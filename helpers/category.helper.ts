import Category from "../models/category.model";

export const buildCategoryTree = (categoryList: any, parentId: string) => {
  const tree: any = []
  categoryList.forEach((item: any) => {
    if(item.parent === parentId){
      const children = buildCategoryTree(categoryList, item.id);
      tree.push({
        id: item.id,
        name: item.name,
        slug: item.slug,
        status: item.status,
        children: children,
      })
    }
  })
  return tree;
}

export const getCategoryId = async (parentId: string) => {
  let list: string[] = [];
  const listCategory = await Category
    .find({
      deleted: false,
      status: "active",
      parent: parentId,
    });
  
  for(const item of listCategory) {
    list.push(item.id);
    const childIds = await getCategoryId(item.id);
    list.push(...childIds);
  }
  return list;
}