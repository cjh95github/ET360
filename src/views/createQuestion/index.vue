<template>
    <div class="top-select">
        <Select v-model:value="topSelectValue" :options="topSelectOptions" placeholder="品牌选择" allowClear
            style="width: 320px; border-radius: 8px;" />
    </div>
    <div class="chery-config-questionnaire">
        <p class="questionnaire-name">问卷名称</p>
        <Textarea placeholder="问题描述" class="mt-12" auto-size style=" border: none;" />
        <div v-for="(field, key) in configForm" :key="key" class="field-wrapper">
            <template v-if="field.type === '1'">
                <div class="mt-60 field-item" v-show="showQuestion(field)">
                    <div class="question-title"><span class="question-index">{{ key + 1 }}<img
                                class="question-index-icon" src="../../../chery-questionnaire-sdk/images/right.png" alt="" /></span> {{ field.title }}
                    </div>
                    <Textarea v-model:value="field.text" placeholder="问题描述" class="mt-12" auto-size
                        style="width: 500px; border: none;" />
                    <div class="mt-16 ">
                        <div v-for="(item, index) in field.data" :key="index" class="flex mt-12">
                            <div class="option-pill">
                                <Radio :checked="field.selectedOption === item.value"
                                    @click="onToggleOption(field.id, item.value)" />
                                <Textarea v-model:value="item.label" placeholder="请输入选项" auto-size
                                    style="width: 500px; border: none;background:#E9EFF8" />
                                <img class="delete-icon" src="../../../chery-questionnaire-sdk/images/delete.png"
                                    @click="deleteQuestionOption(field.id, index)" alt="删除" />
                            </div>

                        </div>
                        <div class="mt-12 add-option cursor-pointer" @click="addQuestionOption(field.id)"><img
                                class="icon-plus" src="../../../chery-questionnaire-sdk/images/plus.png" alt="" /> 添加选项</div>
                        <div class="side-bar">
                            <img src="../../../chery-questionnaire-sdk/images/delete.png" @click="removeQuestion(key)" alt="" class="item-delete" />
                            <img src="../../../chery-questionnaire-sdk/images/more.png" alt="" class="item-more"
                                @click="openVisibilityModal(field.id)" />
                        </div>

                    </div>
                </div>

                <Popover v-model:visible="addMenuVisible[field.id]" placement="bottomLeft" trigger="click">
                    <template #content>
                        <div class="add-type-popover">
                            <div class="add-type-item" @click="onAddFromPopover('1', key, field.id)">单选题</div>
                            <div class="add-type-item" @click="onAddFromPopover('2', key, field.id)">多选题</div>
                            <div class="add-type-item" @click="onAddFromPopover('3', key, field.id)">简答题</div>
                            <div class="add-type-item" @click="onAddFromPopover('4', key, field.id)">评分题</div>
                        </div>
                    </template>
                    <Button type="dashed" class="mt-12 insert-btn" v-show="showQuestion(field)">
                        <PlusOutlined />插入问题
                    </Button>
                </Popover>
                <Button danger class="mt-12 ml-20" @click="removeQuestion(key)" style="display: none;">删除题目</Button>
            </template>
            <template v-else-if="field.type === '2'">
                <div class="mt-60 field-item" v-show="showQuestion(field)">
                    <div class="question-title">
                        <span class="question-index">{{ key + 1 }}<img class="question-index-icon"
                                src="../../../chery-questionnaire-sdk/images/right.png" alt="" /></span> {{ field.title }}
                    </div>
                    <Textarea v-model:value="field.text" placeholder="问题描述" class="mt-12" auto-size
                        style="width: 500px; border: none;" />
                    <div class="mt-16">
                        <div v-for="(item, index) in field.data" :key="index" class="flex mt-12">
                            <div class="option-pill">
                                <Checkbox :checked="field.selectedOptions?.includes(item.value)"
                                    @change="onToggleCheckbox(field.id, item.value)" />
                                <Textarea v-model:value="item.label" placeholder="请输入选项" auto-size
                                    style="width: 500px; border: none; background:#E9EFF8" />
                                <img class="delete-icon" src="../../../chery-questionnaire-sdk/images/delete.png"
                                    @click="deleteQuestionOption(field.id, index)" alt="删除" />
                            </div>
                        </div>
                        <div class="mt-12 add-option cursor-pointer" @click="addQuestionOption(field.id)">
                            <img class="icon-plus" src="../../../chery-questionnaire-sdk/images/plus.png" alt="" /> 添加选项
                        </div>
                        <div class="side-bar">
                            <img src="../../../chery-questionnaire-sdk/images/delete.png" @click="removeQuestion(key)" alt="" class="item-delete" />
                            <img src="../../../chery-questionnaire-sdk/images/more.png" alt="" class="item-more"
                                @click="openVisibilityModal(field.id)" />
                        </div>
                    </div>
                </div>

                <Popover v-model:visible="addMenuVisible[field.id]" placement="bottomLeft" trigger="click">
                    <template #content>
                        <div class="add-type-popover">
                            <div class="add-type-item" @click="onAddFromPopover('1', key, field.id)">单选题</div>
                            <div class="add-type-item" @click="onAddFromPopover('2', key, field.id)">多选题</div>
                            <div class="add-type-item" @click="onAddFromPopover('3', key, field.id)">简答题</div>
                            <div class="add-type-item" @click="onAddFromPopover('4', key, field.id)">评分题</div>
                        </div>
                    </template>
                    <Button type="dashed" class="mt-12 insert-btn" v-show="showQuestion(field)">
                        <PlusOutlined />插入问题
                    </Button>
                </Popover>
                <Button danger class="mt-12 ml-20" @click="removeQuestion(key)" style="display: none;">删除题目</Button>
            </template>
            <template v-else-if="field.type === '3'">
                <div class="mt-60 field-item" v-show="showQuestion(field)">
                    <div class="question-title">
                        <span class="question-index">{{ key + 1 }}<img class="question-index-icon"
                                src="../../../chery-questionnaire-sdk/images/right.png" alt="" /></span> {{ field.title }}
                    </div>
                    <Textarea v-model:value="field.text" placeholder="问题描述" auto-size class="mt-12"
                        style="width: 500px; border: none;" />
                    <Textarea v-model:value="item.text" placeholder="待填写者输入" auto-size
                        v-for="(item, index) in field.data" :key="index" class="mt-16"
                        style="width: 500px; display: block; border-radius: 8px; min-height: 120px; padding-left: 12px !important;" />
                    <div class="side-bar">
                        <img src="../../../chery-questionnaire-sdk/images/delete.png" @click="removeQuestion(key)" alt="" class="item-delete" />
                        <img src="../../../chery-questionnaire-sdk/images/more.png" alt="" class="item-more" @click="openVisibilityModal(field.id)" />
                    </div>
                </div>

                <Popover v-model:visible="addMenuVisible[field.id]" placement="bottomLeft" trigger="click">
                    <template #content>
                        <div class="add-type-popover">
                            <div class="add-type-item" @click="onAddFromPopover('1', key, field.id)">单选题</div>
                            <div class="add-type-item" @click="onAddFromPopover('2', key, field.id)">多选题</div>
                            <div class="add-type-item" @click="onAddFromPopover('3', key, field.id)">简答题</div>
                            <div class="add-type-item" @click="onAddFromPopover('4', key, field.id)">评分题</div>
                        </div>
                    </template>
                    <Button type="dashed" class="mt-12 insert-btn" v-show="showQuestion(field)">
                        <PlusOutlined />插入问题
                    </Button>
                </Popover>
                <Button danger class="mt-12 ml-20" @click="removeQuestion(key)" style="display: none;">删除题目</Button>
            </template>
            <!-- <template v-else-if="field.type === '2'">
          <div class="mt-20" v-for="(item, index) in field.data" :key="index">
            <Textarea v-model:value="item.text" placeholder="问答题" auto-size style="width: 500px;" />
            <Textarea v-model:value="item.questionDesc" placeholder="待填写者填入" :auto-size="{ minRows: 3, maxRows: 3 }"
              class="mt-20" style="width: 500px; display: block;" />
          </div>
          <Button type="dashed" @click="addQuestion(field.type, key, field.id)" class="mt-20">新增题目</Button>
          <Button danger class="mt-20 ml-20" @click="removeQuestion(key)">删除题目</Button>
        </template> -->

            <template v-else-if="field.type === '4'">
                <div class="mt-60 field-item" v-show="showQuestion(field)">
                    <div class="question-title">
                        <span class="question-index">{{ key + 1 }}<img class="question-index-icon"
                                src="../../../chery-questionnaire-sdk/images/right.png" alt="" /></span> {{ field.title }}
                    </div>
                    <Textarea placeholder="问题描述" auto-size class="mt-12" style="width: 500px; border: none;" />
                    <div class="mt-16 rating-wrapper">
                        <span v-for="i in 5" :key="i" class="rating-emoji" :class="{ active: field.selected === i }"
                            @click="field.selected = i">
                            <img :src="emojiImages[i]" alt="" class="emoji-img" />
                            <span class="emoji-label">{{ emojiLabels[i] }}</span>
                        </span>
                    </div>
                    <div class="side-bar">
                        <img src="../../../chery-questionnaire-sdk/images/delete.png" @click="removeQuestion(key)" alt="" class="item-delete" />
                        <img src="../../../chery-questionnaire-sdk/images/more.png" alt="" class="item-more" @click="openVisibilityModal(field.id)" />
                    </div>
                </div>

                <Popover v-model:visible="addMenuVisible[field.id]" placement="bottomLeft" trigger="click">
                    <template #content>
                        <div class="add-type-popover">
                            <div class="add-type-item" @click="onAddFromPopover('1', key, field.id)">单选题</div>
                            <div class="add-type-item" @click="onAddFromPopover('2', key, field.id)">多选题</div>
                            <div class="add-type-item" @click="onAddFromPopover('3', key, field.id)">简答题</div>
                            <div class="add-type-item" @click="onAddFromPopover('4', key, field.id)">评分题</div>
                        </div>
                    </template>
                    <Button type="dashed" class="mt-12 insert-btn" v-show="showQuestion(field)">
                        <PlusOutlined />插入问题
                    </Button>
                </Popover>
                <Button danger class="mt-12 ml-20" @click="removeQuestion(key)" style="display: none;">删除题目</Button>
            </template>


        </div>

        <div class="btn-wrapper">
            <Button type="primary" @click="saveQuestionnaire" class="mt-20 save-btn">
                保存问卷
            </Button>
        </div>

        <!-- <Checkbox.Group v-model:value="value3" :options="options" /> -->
        <Modal v-model:open="visibilityModal.open" title="题目显示逻辑" :maskClosable="false">
            <div class="select-equals-row mt-12">
                <Select v-model:value="visibilityModal.selectedQuestionId" :options="questionNumberOptions"
                    placeholder="请选择题目编号" style="width: 320px;" />
                <span class="equals-text">等于</span>
                <Select v-model:value="visibilityModal.selectedAnswerValue" :options="answerOptionsForSelectedQuestion"
                    :disabled="answerOptionsForSelectedQuestion.length === 0" placeholder="请选择答案选项"
                    style="width: 320px;" />
            </div>

            <template #footer>
                <Button @click="closeVisibilityModal">取消</Button>
                <Button type="primary" @click="confirmVisibility">确定</Button>
            </template>
        </Modal>
    </div>
</template>
<script setup lang="ts">
import {
    Button,
    Drawer,
    Modal,
    Popover,
    Slider,
    Switch,
    message,
    Input,
    Textarea,
    InputNumber,
    Radio,
    Checkbox,
    FusedThemeConfig,
    Select
} from '@design-middle-center/fuse-design-vue'
import { Item } from 'ant-design-vue/es/menu';
import { PlusOutlined } from '@ant-design/icons-vue'
import { ref, onBeforeMount, computed } from 'vue'
interface IConfigForm {
    type: string;
    id: string;
    title?: string;
    selected?: number;
    selectedOption?: string;
    selectedOptions?: string[];
    data?: Array<{ type: string, text: string, questionDesc?: string }> | Array<{ value: string, label: string }>;
    visibleIf?: { questionId: string; answerValue: string };
}
const random8 = () => Math.random().toString(36).slice(-8);
const random12 = () => Math.random().toString(36).slice(-10);
const configForm = ref<IConfigForm[]>([
    {
        id: random8(), type: '1', title: "单选题", selectedOption: '', data: [
            { value: random12(), label: "" },
            { value: random12(), label: "" },
            { value: random12(), label: "" }
        ]
    },
    {
        id: random8(), type: '2', title: "多选题", selectedOptions: [], data: [
            { value: random12(), label: "" },
            { value: random12(), label: "" },
            { value: random12(), label: "" }
        ]
    },
    {
        id: random8(), type: '3', title: "简答题", data: [
            { type: "text", text: "" }
        ]
    },
    { id: random8(), type: '4', title: "评分题", selected: 0 },
])
const options = [
    { label: 'Apple1', value: 'Apple' },
    { label: 'Pear1', value: 'Pear' },
    { label: 'Orange1', value: 'Orange' },
]
const value3 = ref(['Pear'])

// 顶部独立下拉选择
const topSelectValue = ref<string | undefined>(undefined)
const topSelectOptions = [
    { label: '星途国内', value: 'A' },
    { label: 'Icar国内', value: 'B' },
    { label: '菲律宾 OJ', value: 'C' },
]

// 使用图片替代表情
const emojiImages: Record<number, string> = {
    1: new URL('../../../chery-questionnaire-sdk/images/1.png', import.meta.url).href,
    2: new URL('../../../chery-questionnaire-sdk/images/2.png', import.meta.url).href,
    3: new URL('../../../chery-questionnaire-sdk/images/3.png', import.meta.url).href,
    4: new URL('../../../chery-questionnaire-sdk/images/4.png', import.meta.url).href,
    5: new URL('../../../chery-questionnaire-sdk/images/5.png', import.meta.url).href,
}

// 表情对应的文字
const emojiLabels: Record<number, string> = {
    1: '很差',
    2: '不满意',
    3: '一般',
    4: '满意',
    5: '超赞',
}
// 添加问卷类型
const addQuestion = (type: string, index: number, id: string) => {
    console.log(type, index, id, '新增===============');
    const idx = configForm.value.findIndex(item => item.id === id)
    console.log(idx, 'idx============');

    let newItem: IConfigForm | undefined;
    if (type === '1') {
        newItem = {
            id: random8(), type: '1', title: "单选题", selectedOption: '', data: [
                { value: random12(), label: '' },
                { value: random12(), label: '' },
                { value: random12(), label: '' },
            ]
        }
    } else if (type === '2') {
        newItem = {
            id: random8(), type: '2', title: "多选题", selectedOptions: [], data: [
                { value: random12(), label: '' },
                { value: random12(), label: '' },
                { value: random12(), label: '' },
            ]
        }
    } else if (type === '3') {
        newItem = {
            id: random8(), type: '3', title: "简答题", data: [
                { type: 'text', text: '' },
            ]
        }
    } else if (type === '4') {
        newItem = { id: random8(), type: '4', title: "评分题", selected: 0 }
    }

    if (newItem) {
        configForm.value.splice(idx + 1, 0, newItem);
    }
    console.log(configForm.value, 'configForm==========');
}
// 删除问卷类型
const removeQuestion = (index: number) => {
    configForm.value.splice(index, 1);
}

// 添加类型中选项

const addQuestionOption = (id: string) => {
    const idx = configForm.value.findIndex(item => item.id === id);
    configForm.value[idx].data?.push({ value: random12(), label: "" });
    console.log(configForm.value, 'addQuestionOption==========');
}

// 删除类型中的选项
const deleteQuestionOption = (id: string, index) => {
    const idx = configForm.value.findIndex(item => item.id === id);
    configForm.value[idx].data?.splice(index, 1);
}

// 选项单选切换（再次点击取消选中）
const onToggleOption = (id: string, value: string) => {
    const idx = configForm.value.findIndex(item => item.id === id)
    if (idx === -1) return
    const current = configForm.value[idx]
    const isSame = current.selectedOption === value
    current.selectedOption = isSame ? '' : value
}

// 多选切换（勾选/取消勾选）
const onToggleCheckbox = (id: string, value: string) => {
    const idx = configForm.value.findIndex(item => item.id === id)
    if (idx === -1) return
    const current = configForm.value[idx]
    const list = current.selectedOptions || (current.selectedOptions = [])
    const pos = list.indexOf(value)
    if (pos >= 0) list.splice(pos, 1)
    else list.push(value)
}

// 保存问卷
const saveQuestionnaire = () => {
    const data = {
        origin: '1', // 1表示星途
        data: configForm.value
    }
    console.log(JSON.stringify(configForm.value), '保存到接口的数据==============');
}

const addMenuVisible = ref<Record<string, boolean>>({})

const onAddFromPopover = (type: string, index: number, id: string) => {
    addQuestion(type, index, id)
    addMenuVisible.value[id] = false
}

// 可见性 Modal 状态
const visibilityModal = ref({
    open: false,
    workingFieldId: null,
    selectedQuestionId: undefined,
    selectedAnswerValue: undefined,
})

// 打开/关闭
const openVisibilityModal = (fieldId: string) => {
    visibilityModal.value.open = true;
    visibilityModal.value.workingFieldId = fieldId;
    visibilityModal.value.selectedQuestionId = undefined;
    visibilityModal.value.selectedAnswerValue = undefined;
};
const closeVisibilityModal = () => {
    visibilityModal.value.open = false;
    visibilityModal.value.workingFieldId = null;
    visibilityModal.value.selectedQuestionId = undefined;
    visibilityModal.value.selectedAnswerValue = undefined;
};

// 题目编号下拉（按当前顺序，显示“1、2、3...”）
const questionNumberOptions = computed(() => {
    const workingId = visibilityModal.value.workingFieldId;
    return configForm.value
        .filter(q => q.id !== workingId)
        .map(q => {
            const idx = configForm.value.findIndex(x => x.id === q.id);
            return { label: `${idx + 1}（${q.title || typeToLabel(q.type)}）`, value: q.id };
        });
});

// 依据所选题目，给出答案选项（单选/多选用 data；评分题给 1~5；简答题无选项）
const answerOptionsForSelectedQuestion = computed(() => {
    const qid = visibilityModal.value.selectedQuestionId;
    if (!qid) return [];
    const q = configForm.value.find(x => x.id === qid);
    if (!q) return [];
    if (q.type === '1' || q.type === '2') {
        const arr = (q.data as Array<{ value: string; label: string }>) || [];
        return arr.map(opt => ({ label: opt.label || opt.value, value: opt.value }));
    } else if (q.type === '4') {
        return [
            { label: '😡 1', value: '1' },
            { label: '😕 2', value: '2' },
            { label: '😐 3', value: '3' },
            { label: '🙂 4', value: '4' },
            { label: '😄 5', value: '5' },
        ];
    }
    // 简答题无预设选项
    return [];
});

// 确认：把条件写入当前题目 visibleIf
const confirmVisibility = () => {
    const workingId = visibilityModal.value.workingFieldId;
    if (!workingId) return;
    const idx = configForm.value.findIndex(x => x.id === workingId);
    if (idx === -1) return;

    const qid = visibilityModal.value.selectedQuestionId;
    const ans = visibilityModal.value.selectedAnswerValue;
    if (!qid || !ans) {
        closeVisibilityModal();
        return;
    }
    if (qid === workingId) {
        message?.warning?.('不能选择当前题目作为条件');
        return;
    }
    configForm.value[idx].visibleIf = { questionId: qid, answerValue: String(ans) };
    closeVisibilityModal();
};

// 工具：类型转标签
const typeToLabel = (type: string) => {
    switch (type) {
        case '1': return '单选题';
        case '2': return '多选题';
        case '3': return '简答题';
        case '4': return '评分题';
        default: return '题目';
    }
};

// 显示逻辑：没有条件 => 显示；有条件 => 对应题的答案匹配才显示
const showQuestion = (field: IConfigForm): boolean => {
    const cond = field.visibleIf;
    if (!cond) return true;
    const refQ = configForm.value.find(x => x.id === cond.questionId);
    if (!refQ) return true; // 参考题被删，则不限制显示

    if (refQ.type === '1') {
        // 单选
        return (refQ.selectedOption || '') === cond.answerValue;
    } else if (refQ.type === '2') {
        // 多选
        return (refQ.selectedOptions || []).includes(cond.answerValue);
    } else if (refQ.type === '4') {
        // 评分
        return String(refQ.selected || '') === cond.answerValue;
    }
    // 简答题不产生选项，默认不匹配（或放宽为始终显示）
    return true;
};

</script>
<style scoped lang="scss">
.chery-config-questionnaire {
    background: white;
    border-radius: 8px;
    padding: 20px 45px 20px 45px;
    width: 100%;
    min-height: 100vh;

    // .delete-question-option {
    //   display: inline-block;
    //   width: 60px;
    //   color: #666;
    //   cursor: pointer;
    // }
}

.field-wrapper {
    // border: 1px solid #E9EFF8;
}

.questionnaire-name {
    font-size: 30px;
    // font-weight: 600;
    color: #333;
    margin-top: 28px;
}

.field-item {
    position: relative;
    padding: 20px 32px;
    border-radius: 8px;
    border: 1px solid transparent;
    /* 默认透明边框，占位避免抖动 */
    transition: all 0.25s ease;
    /* 平滑过渡 */
}

.field-item:hover {
    border-color: #E8E9E9;
    /* hover 时边框显示 */
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    /* hover 时出现阴影 */
}


.question-title {
    display: flex;
    align-items: center;
    font-size: 18px;
    font-weight: 300;
}

.question-index {
    display: flex;
    align-items: center;
    margin-right: 4px;
    font-weight: 300;
    color: #176BF8;
}

.question-index-icon {
    width: 13px;
    height: 11px;
    margin: auto 6px;
}

.add-type-popover {
    display: flex;
    flex-direction: column;
}

.add-type-item {
    padding: 6px 12px;
    cursor: pointer;
    border-radius: 6px;
}

.add-type-item:hover {
    background: rgba(23, 107, 248, 0.06);
}

.top-select {
    padding: 0 0 16px 0;
}

.cursor-pointer {
    cursor: pointer;
}

.mt-20 {
    margin-top: 20px;
}

.mt-12 {
    margin-top: 12px;
}

.mt-16 {
    margin-top: 16px;
}

.mt-60 {
    margin-top: 60px;
}

.ml-20 {
    margin-left: 20px;
}

.flex {
    display: flex;
}

.rating-wrapper {
    display: flex;
    align-items: center;
    gap: 24px;
}

.icon-plus {
    width: 12px;
    height: 12px;
    cursor: pointer;
}

.item-delete {
    width: 20px;
    height: 20px;
    margin-right: 12px;
    cursor: pointer;
}

.item-more {
    width: 20px;
    height: 20px;
    cursor: pointer;
}

.rating-emoji {
    font-size: 28px;
    cursor: pointer;
    filter: grayscale(100%);
    transition: transform 0.15s ease, filter 0.15s ease;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
}

.rating-emoji:hover {
    transform: scale(1.05);
}

.rating-emoji.active {
    filter: none;
}

.emoji-img {
    width: 36px;
    height: 37px;
    display: block;
}

.emoji-label {
    font-size: 12px;
    color: #666;
    line-height: 1;
}

.option-pill {
    border: 1px solid rgba(23, 107, 248, 0.4);
    border-radius: 40px;
    background: #E9EFF8;
    display: flex;
    align-items: center;
    // gap: 8px;
    padding: 4px 12px;
    transition: border-color 0.15s ease, background-color 0.15s ease;
}

.option-pill:hover {
    border-color: rgba(23, 107, 248, 1);
    background: #E9EFF8;
}

.delete-icon {
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s;
    width: 16px;
    height: 16px;
    cursor: pointer;
}

.option-pill:hover .delete-icon {
    opacity: 1;
    visibility: visible;
}

.side-bar {
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s;
    position: absolute;
    right: 24px;
    top:
        12px;
}

.field-item:hover .side-bar {
    opacity: 1;
    visibility: visible;
}

.select-equals-row {
    display: flex;
    align-items: center;
    gap: 12px;
}

.equals-text {
    color: #666;
    white-space: nowrap;
}

.btn-wrapper {
    display: flex;
}

.save-btn {
    margin-left: auto;
}
</style>
<style>
.ant-input:focus {
    box-shadow: none !important;
}

/* .ant-radio-wrapper {
    padding: 4px 0 4px 12px;
  } */

.ant-input {
    max-width: 90% !important;
    padding-left: 0 !important;
}

.ant-checkbox-wrapper {
    margin-inline-end: 8px;
}

/* .ant-btn {
    padding: 4px 32px;
    background: #F2F2F0;
  } */
.insert-btn {
    padding: 4px 32px;
    margin-left: 32px;
    background: #F2F2F0;
}

.ant-btn-dashed {
    border-style: none !important;
}
</style>