// common.js
import modal from "@/plugins/modal.js";
import _ from 'lodash-es';
import {equipmentPlanCancelProduction, equipmentPlanProduction} from "@/api/plan/plan.js";


// 通用的排产方法
async function handleProduction(selectEquipmentPlanList) {
    console.log(selectEquipmentPlanList);
    if (_.isEmpty(selectEquipmentPlanList)) {
        modal.msgWarning('请选择机台计划');
        return;
    }
    const filterList = _.filter(selectEquipmentPlanList, o => o.status !== 0);
    if (filterList.length > 0) {
        modal.msgWarning('请选择未排产机台计划');
        return;
    }

    const result= await modal.confirm('确认排产？');
    if (!result) return; // 如果用户取消，则直接返回

    for (const equipmentPlan of selectEquipmentPlanList) {
        try {
            await equipmentPlanProduction({ id: equipmentPlan.id });
        } catch (e) {
            modal.msgError(equipmentPlan.code + '排产失败');
            console.log(e);
            return;
        }
    }
    modal.msgSuccess('下发排产成功');
}

// 撤销排产
async function handleDeleteProduction(selectEquipmentPlanList) {
    if (_.isEmpty(selectEquipmentPlanList)) {
        modal.msgWarning('请选择机台计划');
        return;
    }
    const filterList = _.filter(selectEquipmentPlanList, o => o.status !== 1);
    if (filterList.length > 0) {
        modal.msgWarning('请选择已排产机台计划');
        return;
    }

    const result =await modal.confirm('确认撤销排产？');
    if (!result) return;
    for (const equipmentPlan of selectEquipmentPlanList) {
        try{
            await equipmentPlanCancelProduction({id: equipmentPlan.id});
        } catch (e) {
            modal.msgError( equipmentPlan.code + '撤销排产失败')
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