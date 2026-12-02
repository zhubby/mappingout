/**
 * [INPUT]: 依赖稳定资料实体和各模块可翻译字段的边界。
 * [OUTPUT]: 提供共用资料路径及五套校对资料的双语字段。
 * [POS]: 内容投影、编译与来源审计共用的字段目录。
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
export type Dataset = 'catalog' | 'armor' | 'calendar' | 'quests' | 'skills';
export type ContentDataset = Dataset | 'builds';
export const datasets: Dataset[] = ['catalog', 'armor', 'calendar', 'quests', 'skills'];
export function contentPaths(dataset: ContentDataset, locale?: 'en' | 'zh-TW'): string[] {
  const source = `data/${dataset}.json`;
  if (dataset === 'builds') return locale === 'zh-TW' ? [source, 'data/i18n/zh-TW/builds.json'] : [source];
  return [source, `data/i18n/zh-TW/${dataset}.json`, `data/i18n/en/${dataset}.json`];
}
export interface TextField { key: string; path: (string | number)[]; source: string; english?: string }
const schemas: Record<Dataset, string[]> = {
  catalog: [
    'campaigns.*.name', 'campaigns.*.shortName', 'regions.*.name', 'professions.*.name',
    'records.*.name', 'records.*.description', 'records.*.details.*', 'records.*.attribute',
    'records.*.locations.*.note', 'records.*.locations.*.boss',
    ...['skill', 'skill.pvp'].flatMap(prefix => ['title','professionName','attribute','type','description','conciseDescription','acquisition.*.title','acquisition.*.areas.*','acquisition.*.text','warnings.*.text'].map(p => `records.*.${prefix}.${p}`)),
    ...['title','areas.*','allianceLocationsText','skills.*','skillsText','drops.*','dropConditionsText','notes','service'].map(p=>`records.*.npc.${p}`),
    ...['title','type','campaign','region','exits.*'].map(p=>`records.*.area.${p}`),
    'stories.*.title','stories.*.introduction','stories.*.arcs.*.title','stories.*.arcs.*.text','stories.*.arcs.*.missions.*','stories.*.arcs.*.note',
  ],
  armor: ['sets.*.name','sets.*.notes','offers.*.location','offers.*.notes','offers.*.pieces.*.name','armorers.*.name','armorers.*.locations.*','armorers.*.notes','materials.*.name'],
  calendar: ['name','objective','requirements','rewards','giver','turnIn','notes','location','exchange.item'].map(p=>`activities.*.${p}`),
  quests: ['chapters.*.name','chapters.*.introduction','quests.*.name','quests.*.region','quests.*.givenBy','quests.*.givenAt','quests.*.sections.*.title','quests.*.sections.*.blocks.*.text','quests.*.sections.*.blocks.*.cells.*.*','quests.*.images.*.caption'],
  skills: ['skills.*.name',...['name','attribute','type','description','conciseDescription','descriptionTemplate','effects.*.label','effects.*.condition','acquisition.*.title','acquisition.*.areas.*','acquisition.*.text','notes.*','target','range','aoe','tags.*'].map(p=>`skills.*.variants.*.${p}`),'tracks.*.name'],
};
// Keys use stable entity IDs where available. IDs, facts, source revisions, legacy
// originals, coordinates, recipe amounts and rotation epochs never enter this list.
export function contentFields(data: unknown, dataset: Dataset): TextField[] {
  const output: TextField[]=[];
  for(const pattern of schemas[dataset]) {
    function visit(value: unknown, parts: string[], path: (string|number)[], key: string[], parent?: Record<string, unknown>) {
      if(!parts.length) {
        if(typeof value==='string' && value.trim()) {
          const unresolved=(parent?.wiki as {identityStatus?:string}|undefined)?.identityStatus==='unresolved';
          let english=path.at(-1)==='name'&&!unresolved&&typeof parent?.englishName==='string'?parent.englishName:undefined;
          if(!unresolved&&path.at(-1)==='description'&&parent?.id&&parent?.kind==='skill')english=(parent.skill as {description?:string}|undefined)?.description;
          if(!unresolved&&path.at(-1)==='description'&&parent?.id&&parent?.kind==='green')english=(parent.item as {acquisitionText?:string}|undefined)?.acquisitionText;
          output.push({key:key.join('/'),path,source:value,...(english?{english}:{})});
        }
        return;
      }
      const [part,...rest]=parts;
      if(part==='*' && Array.isArray(value)) value.forEach((item,index)=>visit(item,rest,[...path,index],[...key,typeof item==='object'&&item!==null&&'id'in item?String(item.id):String(index)]));
      else if(value&&typeof value==='object'&&part in value) visit((value as Record<string,unknown>)[part],rest,[...path,part],[...key,part],value as Record<string,unknown>);
    }
    visit(data,pattern.split('.'),[],[]);
  }
  if(dataset==='quests') {
    const quests=(data as {quests?:{id:string;requirement:unknown}[]}).quests||[];
    quests.forEach((quest,index)=>{
      const visit=(value:unknown,path:(string|number)[])=>{
        const requirement=value as {op?:string;id?:string;text?:string;items?:unknown[]};
        if(requirement.op==='condition'&&requirement.text)output.push({key:`quests/${quest.id}/requirement/${requirement.id}/text`,path:[...path,'text'],source:requirement.text});
        requirement.items?.forEach((item,itemIndex)=>visit(item,[...path,'items',itemIndex]));
      };
      visit(quest.requirement,['quests',index,'requirement']);
    });
  }
  return output;
}

export function atPath(data: unknown, path: (string|number)[]): unknown {
  return path.reduce<unknown>((value,key)=>(value as Record<string|number, unknown>)[key],data);
}
