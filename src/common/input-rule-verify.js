

/**
 * 验证整数
 */
function validateInteger(rule, value, callback) {
    if (!/^\d+$/.test(value)) {
        callback(new Error('请输入有效的整数'));
    } else {
        callback();
    }
}

/**
 * 验证正数（允许小数）
 */
function validatePositiveNumber(rule, value, callback) {
    if (!/^\d+(\.\d+)?$/.test(value) || parseFloat(value) <= 0) {
        callback(new Error('请输入正数'));
    } else {
        callback();
    }
}

/**
 * 验证非负数
 */
function validateNonNegativeNumber(rule, value, callback) {
    if (!/^\d+(\.\d+)?$/.test(value) || parseFloat(value) < 0) {
        callback(new Error('请输入非负数'));
    } else {
        callback();
    }
}

/**
 * 验证小数是否符合两位小数的规则
 */
function validateDecimal(rule, value, callback) {
    if (!/^\d+(\.\d{1,2})?$/.test(value)) {
        callback(new Error('请输入有效的小数（最多两位小数）'));
    } else {
        callback();
    }
}

/**
 * 验证中国大陆电话号码
 */
function validatePhoneNumber(rule, value, callback) {
    if (!/^1[3-9]\d{9}$/.test(value)) {
        callback(new Error('请输入有效的手机号'));
    } else {
        callback();
    }
}

/**
 * 验证电子邮箱
 */
function validateEmail(rule, value, callback) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        callback(new Error('请输入有效的邮箱地址'));
    } else {
        callback();
    }
}

/**
 * 验证身份证号码（中国大陆）
 */
function validateIDCard(rule, value, callback) {
    if (!/^\d{15}$|^\d{18}$|^\d{17}(\d|X|x)$/.test(value)) {
        callback(new Error('请输入有效的身份证号码'));
    } else {
        callback();
    }
}

/**
 * 验证 URL
 */
function validateURL(rule, value, callback) {
    if (!/^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w- .\/?%&=]*)?$/.test(value)) {
        callback(new Error('请输入有效的 URL'));
    } else {
        callback();
    }
}

/**
 * 验证密码强度（至少8位，包含字母和数字）
 */
function validatePassword(rule, value, callback) {
    if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(value)) {
        callback(new Error('密码至少8位，且包含字母和数字'));
    } else {
        callback();
    }
}

/**
 * 验证日期格式 YYYY-MM-DD
 */
function validateDate(rule, value, callback) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        callback(new Error('请输入有效的日期格式 YYYY-MM-DD'));
    } else {
        callback();
    }
}

export {
    validateInteger,
    validatePositiveNumber,
    validateNonNegativeNumber,
    validateDecimal,
    validatePhoneNumber,
    validateEmail,
    validateIDCard,
    validateURL,
    validatePassword,
    validateDate
}


