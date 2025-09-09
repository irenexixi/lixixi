// 模板数据
export const templates = [
  {
    name: '项目1',
    description: '项目1描述',
    markdown: 'admin.md',
    gitRepo: '--',
    demoUrl: '--',
    tag: 'NEW',
  },
];

// 根据名称查找模板
export function findTemplateByName(name) {
  return templates.find(template => template.name === name) || null;
}
