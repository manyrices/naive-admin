import { NIcon } from "naive-ui"
import { h, type Component } from "vue"

type genFunc<T> = (item: T, Tree: T[]) => void
export function treeToList<T extends object, U extends keyof T>(childName: U, tree: T[], list: T[] = [], func?: genFunc<T>) {
  const queue = [...tree]
  while(queue.length) {
    const node = queue.shift() as T
    list.push(node)
    const children = node[childName] as T[]
    if (children) {
      if (func) func(node, children)
      treeToList(childName, children, list, func)
    }
  }
  return list
}
/**
 * 对象深拷贝
 */
export function recursion<T extends object, U extends keyof T>(param: T[U]): T
export function recursion<T extends object>(param: T): T
export function recursion(param: any) {
  let objClone: any
  if (Array.isArray(param)) {
    objClone = [];
  } else {
    objClone = {};
  }
  for (let item in param) {
    if (param.hasOwnProperty(item)) {
      if (param[item] && typeof param[item] === 'object') {
        objClone[item] = recursion(param[item])
      } else {
        objClone[item] = param[item]
      }
    }
  }
  return objClone
}
export function generateUniqueRandomString(length: number) {
  const existingStrings: string[] = []
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result;
  do {
    result = '';
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
  } while (existingStrings.includes(result));

  existingStrings.push(result);
  return result;
}
/*
加载icon方法
*/
export function renderIcon(icon: Component) {
  return () => {
    return h(NIcon, null, {
      default: () => h(icon)
    })
  }
}