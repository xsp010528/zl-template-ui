import {login, logout, getLoginUser} from '@/api/platform/auth.js'
import {getToken, setToken, removeToken} from '@/utils/auth'

const useUserStore = defineStore(
    'user',
    {
        state: () => ({
            token: getToken(),
            id: '',
            code: '',
            name: '',
            avatar: '',
            roles: [],
            permissions: []
        }),

        actions: {
            // 登录
            login(userInfo) {
                const code = userInfo.code.trim();
                const password = userInfo.password;
                return new Promise((resolve, reject) => {
                    login(code, password).then(res => {
                        setToken(res.data.token);
                        this.token = res.data.token;
                        resolve();
                    }).catch(error => {
                        reject(error);
                    })
                })
            },

            // 获取用户信息
            getLoginUser() {
                return new Promise((resolve, reject) => {
                    getLoginUser().then(res => {
                        this.id = res.data.id;
                        this.name = res.data.name;
                        this.code = res.data.code;
                        this.permissions = res.data.permissions;
                        this.routes = res.data.routes;
                        resolve(res);
                    }).catch(error => {
                        reject(error);
                    })
                })
            },

            // 退出系统
            logout() {
                return new Promise((resolve, reject) => {
                    logout(this.token).then(() => {
                        this.token = '';
                        this.permissions = [];
                        this.routes = [];
                        removeToken();
                        resolve();
                    }).catch(error => {
                        reject(error);
                    })
                })
            }
        }
    })

export default useUserStore;
