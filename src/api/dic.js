// dic.js

// 工序
const ProcessCode = {
    "膨布": "HZL-PB",
    "开幅": "HZL-KF",
    "翻布": "HZL-FB",
    "上胶定型": "HZL-DX",
    "烫剪": "HZL-TJ",
    "检验": "HZL-JY",
    "裁条": "HZL-CT",
    "底经整经": "DJ",
    "绒经整经": "RJ",
    "织布": "ZB",
    "刷剪": "HZL-SJ"
};

// 工艺
const RouteCode = {
    "绒经整经-织布": "ZJ-ZB",
    "涤纶低弹丝": "涤纶低弹丝",
}

// 设备类别
const equipmentCategoryCode = {
    "平机": "PJ",
    "大经编": "DJB",
    "小经编": "XJB",
    "圆机": "YJ",
    "经编-底径": "JB-DJ",
    "经编-绒经": "JB-RJ",
    "平机-底径": "PJ-DJ",
    "平机-绒经": "PJ-RJ"
}

export {
    ProcessCode,
    RouteCode,
    equipmentCategoryCode
}




