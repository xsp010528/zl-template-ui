import {constantRoutes} from '@/router';
import Layout from '@/layout/index';
import ParentView from '@/components/ParentView';
import IframeInternal from '@/layout/components/IframeInternal';
import InnerLink from '@/layout/components/InnerLink';

const modules = import.meta.glob('./../../views/**/*.vue')

const usePermissionStore = defineStore(
    'permission',
    {
        state: () => ({
            routes: [],
            addRoutes: [],
            defaultRoutes: [],
            topbarRouters: [],
            sidebarRouters: []
        }),

        actions: {
            setRoutes(routes) {
                this.addRoutes = routes;
                this.routes = constantRoutes.concat(routes);
            },

            setDefaultRoutes(routes) {
                this.defaultRoutes = constantRoutes.concat(routes);
            },

            setTopbarRoutes(routes) {
                this.topbarRouters = routes;
            },

            setSidebarRouters(routes) {
                this.sidebarRouters = routes;
            },

            generateRoutes(routes) {
                return new Promise(resolve => {
                    const sdata = JSON.parse(JSON.stringify(routes));
                    const rdata = JSON.parse(JSON.stringify(routes));
                    const defaultData = JSON.parse(JSON.stringify(routes));
                    const sidebarRoutes = filterAsyncRouter(sdata);
                    const rewriteRoutes = filterAsyncRouter(rdata, false, true);
                    const defaultRoutes = filterAsyncRouter(defaultData);
                    this.setRoutes(rewriteRoutes);
                    this.setSidebarRouters(constantRoutes.concat(sidebarRoutes));
                    this.setDefaultRoutes(sidebarRoutes);
                    this.setTopbarRoutes(defaultRoutes);
                    resolve(rewriteRoutes);
                })
            }
        }
    })

function filterAsyncRouter(asyncRouterMap, lastRouter = false, type = false) {
    return asyncRouterMap.filter(route => {
        if (type && route.children) {
            route.children = filterChildren(route.children);
        }
        if (route.type) {
            route.hidden = false;
            if (route.type === 10) {
                // 目录
                route.path = '/' + route.path;
                route.alwaysShow = true;
                route.component = Layout;
            } else if (route.type === 11) {
                // 子目录
                route.component = ParentView;
            } else if (route.type === 21) {
                // Iframe内链
                route.component = IframeInternal;
            } else if (route.type ===  22) {
                // Iframe外链
            } else if (route.type === 23) {
                // 新窗口内链
            } else if (route.type === 24) {
                // 新窗口外链
            } else {
                route.component = loadView(route.component);
            }
        }
        if (route.children != null && route.children && route.children.length) {
            route.children = filterAsyncRouter(route.children, route, type);
        } else {
            delete route['children'];
            delete route['redirect'];
        }
        return true;
    })
}

function filterChildren(childrenMap, lastRouter = false) {
    var children = [];
    childrenMap.forEach((el, index) => {
        if (el.children && el.children.length) {
            if (el.component === 'ParentView' && !lastRouter) {
                el.children.forEach(c => {
                    c.path = el.path + '/' + c.path;
                    if (c.children && c.children.length) {
                        children = children.concat(filterChildren(c.children, c));
                        return;
                    }
                    children.push(c);
                })
                return;
            }
        }
        if (lastRouter) {
            el.path = lastRouter.path + '/' + el.path;
            if (el.children && el.children.length) {
                children = children.concat(filterChildren(el.children, el));
                return;
            }
        }
        children = children.concat(el);
    })
    return children;
}

export const loadView = (view) => {
    let res;
    for (const path in modules) {
        const dir = path.split('views/')[1].split('.vue')[0];
        if (dir === view) {
            res = () => modules[path]();
        }
    }
    return res;
}

export default usePermissionStore;
