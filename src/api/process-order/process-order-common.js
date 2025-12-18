// process-order-common.js
import modal from "@/plugins/modal.js";
import _ from 'lodash-es';
import {processOrderCancelProduction, processOrderProduction} from "@/api/process-order/process-order.js";


// 通用的排产方法
async function handleProduction(selectProcessOrderList) {
    console.log(selectProcessOrderList);
    if (_.isEmpty(selectProcessOrderList)) {
        modal.msgWarning('请选择工序工单');
        return;
    }
    const filterList = _.filter(selectProcessOrderList, o => o.status !== 0);
    if (filterList.length > 0) {
        modal.msgWarning('请选择未排产工序工单');
        return;
    }

    const result= await modal.confirm('确认排产？');
    if (!result) return; // 如果用户取消，则直接返回

    for (const processOrder of selectProcessOrderList) {
        try {
            await processOrderProduction({ id: processOrder.id });
        } catch (e) {
            modal.msgError(processOrder.code + '排产失败');
            console.log(e);
            return;
        }
    }
    modal.msgSuccess('下发排产成功');
}

// 撤销排产
async function handleDeleteProduction(selectProcessOrderList) {
    if (_.isEmpty(selectProcessOrderList)) {
        modal.msgWarning('请选择工序工单');
        return;
    }
    const filterList = _.filter(selectProcessOrderList, o => o.status !== 1);
    if (filterList.length > 0) {
        modal.msgWarning('请选择已排产工序工单');
        return;
    }

    const result =await modal.confirm('确认撤销排产？');
    if (!result) return;
    for (const processOrder of selectProcessOrderList) {
        try{
            await processOrderCancelProduction({id: processOrder.id});
        } catch (e) {
            modal.msgError( processOrder.code + '撤销排产失败')
            console.log(e)
            return;
        }
    }
    modal.msgSuccess('撤销排产成功')
}


export {
    handleProduction,
    handleDeleteProduction
};