<template>
  <div class="p-2">
    <el-row :gutter="20">
      <el-col :lg="4" :xs="24" style="">
        <el-card shadow="hover">
          <el-input v-model="deptName" placeholder="请输入部门名称" prefix-icon="Search" clearable />
          <el-tree
            ref="deptTreeRef"
            class="mt-2"
            node-key="id"
            :data="enabledDeptOptions"
            :props="{ label: 'label', children: 'children' } as any"
            :expand-on-click-node="false"
            :filter-node-method="filterNode"
            highlight-current
            default-expand-all
            @node-click="handleNodeClick"
          />
        </el-card>
      </el-col>
      <el-col :lg="20" :xs="24">
        <transition :enter-active-class="proxy?.animate.searchAnimate.enter" :leave-active-class="proxy?.animate.searchAnimate.leave">
          <div v-show="showSearch" class="mb-[10px]">
            <el-card shadow="hover">
              <el-form ref="queryFormRef" :model="queryParams" :inline="true">
                <el-form-item label="姓名" prop="name">
                  <el-input v-model="queryParams.name" placeholder="请输入员工姓名" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="英文名" prop="englishName">
                  <el-input v-model="queryParams.englishName" placeholder="请输入员工英文名" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="身份证号" prop="idCardNumber">
                  <el-input v-model="queryParams.idCardNumber" placeholder="请输入身份证号" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="手机号码" prop="phoneNumber">
                  <el-input v-model="queryParams.phonenumber" placeholder="请输入手机号码" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="备用手机号码" prop="phoneNumber1">
                  <el-input v-model="queryParams.phonenumber1" placeholder="请输入备用手机号码" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="员工工号" prop="employeeNumber">
                  <el-input v-model="queryParams.employeeNumber" placeholder="请输入员工工号" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="在职状态" prop="status">
                  <el-select v-model="queryParams.status" placeholder="请选择在职状态" clearable>
                    <el-option v-for="dict in pro_employee_status" :key="dict.value" :label="dict.label" :value="dict.value" />
                  </el-select>
                </el-form-item>
                <el-form-item label="基本工资" prop="basicSalary">
                  <el-input v-model="queryParams.basicSalary" placeholder="请输入基本工资" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="实发工资" prop="actualSalary">
                  <el-input v-model="queryParams.actualSalary" placeholder="请输入实发工资" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="工资成本" prop="salaryCost">
                  <el-input v-model="queryParams.salaryCost" placeholder="请输入工资成本" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="主身份" prop="isMainPost">
                  <el-select v-model="queryParams.isMainPost" placeholder="请选择是否主身份" clearable>
                    <el-option v-for="dict in pro_main_post" :key="dict.value" :label="dict.label" :value="dict.value" />
                  </el-select>
                </el-form-item>
                <el-form-item label="岗位">
                  <el-select v-model="queryParams.postId" placeholder="请选择" clearable>
                    <el-option
                      v-for="item in postOptions"
                      :key="item.postId"
                      :label="item.postName"
                      :value="item.postId"
                      :disabled="item.status == '1'"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="入职日期" prop="hireDate">
                  <el-date-picker clearable v-model="queryParams.hireDate" type="date" value-format="YYYY-MM-DD" placeholder="请选择入职日期" />
                </el-form-item>
                <el-form-item label="离职日期" prop="dimissionDate">
                  <el-date-picker clearable v-model="queryParams.dimissionDate" type="date" value-format="YYYY-MM-DD" placeholder="请选择离职日期" />
                </el-form-item>
                <el-form-item label="职位" prop="position">
                  <el-select v-model="queryParams.position" placeholder="请选择职位" clearable>
                    <el-option v-for="dict in pro_position_list" :key="dict.value" :label="dict.label" :value="dict.value" />
                  </el-select>
                </el-form-item>
                <el-form-item label="是否主管" prop="isSupervisor">
                  <el-select v-model="queryParams.isSupervisor" placeholder="请选择是否主管" clearable>
                    <el-option v-for="dict in pro_is_supervisor" :key="dict.value" :label="dict.label" :value="dict.value" />
                  </el-select>
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                  <el-input v-model="queryParams.email" placeholder="请输入邮箱" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="分机号" prop="extensionNumber">
                  <el-input v-model="queryParams.extensionNumber" placeholder="请输入分机号" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="办公地点" prop="officeLocation">
                  <el-input v-model="queryParams.officeLocation" placeholder="请输入办公地点" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                <el-form-item label="登录号" prop="loginNumber">
                  <el-input v-model="queryParams.loginNumber" placeholder="请输入登录号" clearable @keyup.enter="handleQuery" />
                </el-form-item>
                  <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
                  <el-button icon="Refresh" @click="resetQuery">重置</el-button>
              </el-form>
            </el-card>
          </div>
        </transition>

        <el-card shadow="never">
          <template #header>
            <el-row :gutter="10" class="mb8">
              <el-col :span="1.5">
                <el-button type="primary" plain icon="Plus" @click="handleAdd" v-hasPermi="['profile:staff:add']">新增</el-button>
              </el-col>
              <el-col :span="1.5">
                <el-button type="success" plain icon="Edit" :disabled="single" @click="handleUpdate()" v-hasPermi="['profile:staff:edit']"
                >修改</el-button
                >
              </el-col>
              <el-col :span="1.5">
                <el-button type="danger" plain icon="Delete" :disabled="multiple" @click="handleDelete()" v-hasPermi="['profile:staff:remove']"
                >删除</el-button
                >
              </el-col>
              <el-col :span="1.5">
                <el-button type="warning" plain icon="Download" @click="handleExport">导出</el-button>
              </el-col>
              <el-col :span="1.5">
                <el-button type="success" plain icon="Upload" @click="handleImport">导入</el-button>
              </el-col>
              <el-col :span="1.5">
                <el-button type="info" plain icon="Document" @click="handleDownloadTemplate">下载模板</el-button>
              </el-col>
              <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
            </el-row>
          </template>

          <el-table v-loading="loading" border :data="staffList" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column label="档案id" align="center" prop="proStaffId" v-if="false" />
            <el-table-column label="冻结状态" align="center" prop="isFrozen" width="100">
              <template #default="scope">
                <el-tag
                  :type="scope.row.isFrozen === '0' ? 'success' : 'danger'"
                >
                  {{ scope.row.isFrozen === '0' ? '正常' : '冻结' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="在职状态" align="center" prop="status" width="80">
              <template #default="scope">
                <dict-tag :options="pro_employee_status" :value="scope.row.status" />
              </template>
            </el-table-column>
            <el-table-column label="员工姓名" align="center" prop="name" width="120" />
            <el-table-column label="员工性别" align="center" prop="sex" width="80">
              <template #default="scope">
                <dict-tag :options="sys_user_sex" :value="scope.row.sex" />
              </template>
            </el-table-column>
            <el-table-column label="员工工号" align="center" prop="employeeNumber" width="120" />
            <el-table-column label="部门号" align="center" prop="deptNumber" width="120" />
            <el-table-column label="登录号" align="center" prop="loginNumber" width="200" />
            <el-table-column label="员工英文名" align="center" prop="englishName" width="120" />
            <el-table-column label="身份证号" align="center" prop="idCardNumber" width="200" />
            <el-table-column label="手机号码" align="center" prop="phonenumber" width="150" />
            <el-table-column label="备用手机号码" align="center" prop="phonenumber1" width="150" />
            <el-table-column label="部门" align="center" prop="deptName" width="120" />
            <el-table-column label="部门层级" align="center" prop="deptLevel" width="80" />
            <el-table-column label="基本工资" align="center" prop="basicSalary" width="120" />
            <el-table-column label="实发工资" align="center" prop="actualSalary" width="120" />
            <el-table-column label="工资成本" align="center" prop="salaryCost" width="120" />
            <el-table-column label="是否主身份" align="center" prop="isMainPost" width="80">
              <template #default="scope">
                <dict-tag :options="pro_main_post" :value="scope.row.isMainPost" />
              </template>
            </el-table-column>
            <el-table-column label="岗位" align="center" prop="postName" width="80" />
            <el-table-column label="入职日期" align="center" prop="hireDate" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.hireDate, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
            <el-table-column label="离职日期" align="center" prop="dimissionDate" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.dimissionDate, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
            <el-table-column label="职位" align="center" prop="position" width="200">
              <template #default="scope">
                <dict-tag :options="pro_position_list" :value="scope.row.position" />
              </template>
            </el-table-column>
            <el-table-column label="是否主管" align="center" prop="isSupervisor">
              <template #default="scope">
                <dict-tag :options="pro_is_supervisor" :value="scope.row.isSupervisor" />
              </template>
            </el-table-column>
            <el-table-column label="邮箱" align="center" prop="email" width="200" />
            <el-table-column label="分机号" align="center" prop="extensionNumber" width="120" />
            <el-table-column label="办公地点" align="center" prop="officeLocation" width="200" />
            <el-table-column label="操作" align="center" fixed="right" class-name="small-padding fixed-width" width="230">
              <template #default="scope">
                <el-tooltip content="修改" placement="top">
                  <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)"></el-button>
                </el-tooltip>
                <el-tooltip :content="scope.row.status === '1' ? '恢复职位' : '离职'" placement="top">
                  <el-button
                    link
                    :type="scope.row.status === '1' ? 'success' : 'info'"
                    :icon="scope.row.status === '1' ? 'RefreshRight' : 'Promotion'"
                    @click="scope.row.status === '1' ? handleRescindResign(scope.row) : handleResign(scope.row)"
                  ></el-button>
                </el-tooltip>
                <el-tooltip content="归档" placement="top">
                  <el-button link type="primary" icon="FolderOpened" @click="handleArchive(scope.row)"></el-button>
                </el-tooltip>
                <el-tooltip :content="scope.row.isFrozen === '1' ? '解除冻结' : '冻结'" placement="top">
                  <el-button
                    link
                    :type="scope.row.isFrozen === '1' ? 'success' : 'warning'"
                    :icon="scope.row.isFrozen === '1' ? 'Sunny' : 'Lock'"
                    @click="handleToggleFreeze(scope.row)"
                  ></el-button>
                </el-tooltip>
                <el-tooltip content="删除" placement="top">
                  <el-button link type="danger" icon="Delete" @click="handleDelete(scope.row)"></el-button>
                </el-tooltip>
              </template>
            </el-table-column>
          </el-table>

          <pagination
            v-show="total > 0"
            :total="total"
            v-model:page="queryParams.pageNum"
            v-model:limit="queryParams.pageSize"
            @pagination="getList"
          />
        </el-card>
      </el-col>
    </el-row>

    <!-- 添加或修改员工档案对话框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" width="700px" append-to-body>
      <el-form ref="staffFormRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="身份证号" prop="idCardNumber">
          <el-input v-model="form.idCardNumber" placeholder="请输入身份证号"  @blur="handleIdCardBlur" />
        </el-form-item>
        <el-form-item label="归属部门" prop="deptId">
          <el-tree-select
            v-model="form.deptId"
            :data="enabledDeptOptions"
            :props="{ value: 'id', label: 'label', children: 'children' } as any"
            value-key="id"
            placeholder="请选择归属部门"
            check-strictly
            @change="handleDeptChange"
          />
        </el-form-item>
        <el-form-item label="员工姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入员工姓名" />
        </el-form-item>
        <el-form-item label="员工英文名" prop="englishName">
          <el-input v-model="form.englishName" placeholder="请输入员工英文名" />
        </el-form-item>
        <el-form-item label="员工性别" prop="sex">
          <el-radio-group v-model="form.sex">
            <el-radio v-for="dict in sys_user_sex" :key="dict.value" :value="dict.value">{{ dict.label }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="手机号码" prop="phonenumber">
          <el-input v-model="form.phonenumber" placeholder="请输入手机号码" />
        </el-form-item>
        <el-form-item label="备用手机号码" prop="phonenumber1">
          <el-input v-model="form.phonenumber1" placeholder="请输入备用手机号码" />
        </el-form-item>
        <!-- 员工工号表单项 - 使用showEmployeeNumberField控制显示 -->
        <el-form-item v-if="showEmployeeNumberField" label="员工工号" prop="employeeNumber">
          <el-input v-model="form.employeeNumber" placeholder="请输入员工工号" maxlength="4" show-word-limit @blur="handleEmployeeNumberBlur" />
        </el-form-item>
        <el-form-item label="在职状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio v-for="dict in pro_employee_status" :key="dict.value" :value="dict.value">{{ dict.label }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="基本工资" prop="basicSalary">
          <el-input v-model="form.basicSalary" placeholder="请输入基本工资" />
        </el-form-item>
        <el-form-item label="实发工资" prop="actualSalary">
          <el-input v-model="form.actualSalary" placeholder="请输入实发工资" />
        </el-form-item>
        <el-form-item label="工资成本" prop="salaryCost">
          <el-input v-model="form.salaryCost" placeholder="请输入工资成本" />
        </el-form-item>
        <el-form-item label="是否主身份" prop="isMainPost">
          <el-radio-group v-model="form.isMainPost">
            <el-radio v-for="dict in pro_main_post" :key="dict.value" :value="dict.value">{{ dict.label }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="岗位">
          <el-select v-model="form.postId" placeholder="请选择">
            <el-option
              v-for="item in postOptions"
              :key="item.postId"
              :label="item.postName"
              :value="item.postId"
              :disabled="item.status == '1'"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="入职日期" prop="hireDate">
          <el-date-picker clearable v-model="form.hireDate" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" placeholder="请选择入职日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="离职日期" prop="dimissionDate">
          <el-date-picker clearable v-model="form.dimissionDate" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" placeholder="请选择离职日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="职位" prop="position">
          <el-select v-model="form.position" placeholder="请选择职位" style="width: 100%">
            <el-option
              v-for="dict in pro_position_list"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="是否主管" prop="isSupervisor">
          <el-radio-group v-model="form.isSupervisor">
            <el-radio v-for="dict in pro_is_supervisor" :key="dict.value" :value="dict.value">{{ dict.label }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="分机号" prop="extensionNumber">
          <el-input v-model="form.extensionNumber" placeholder="请输入分机号" />
        </el-form-item>
        <el-form-item label="办公地点" prop="officeLocation">
          <el-input v-model="form.officeLocation" placeholder="请输入办公地点" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button :loading="buttonLoading" type="primary" @click="submitForm">保存</el-button>
          <el-button :loading="buttonLoading" type="primary" @click="archiveForm">归档</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog v-model="upload.open" :title="upload.title" width="400px" append-to-body>
      <el-upload
        ref="uploadRef"
        :limit="1"
        accept=".xlsx, .xls"
        :headers="upload.headers"
        :action="upload.url + '?updateSupport=' + upload.updateSupport"
        :disabled="upload.isUploading"
        :on-progress="handleFileUploadProgress"
        :on-success="handleFileSuccess"
        :auto-upload="false"
        drag
      >
        <el-icon class="el-icon--upload">
          <i-ep-upload-filled />
        </el-icon>
        <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
        <template #tip>
          <div class="text-center el-upload__tip">
            <div class="el-upload__tip"><el-checkbox v-model="upload.updateSupport" />是否更新已经存在的员工档案数据</div>
            <span>仅允许导入xls、xlsx格式文件。</span>
            <el-link type="primary" :underline="false" style="font-size: 12px; vertical-align: baseline" @click="handleDownloadTemplate">下载模板</el-link>
          </div>
        </template>
      </el-upload>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitFileForm">确 定</el-button>
          <el-button @click="upload.open = false">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="Staff" lang="ts">
import {
  listStaff,
  getStaff,
  delStaff,
  addStaff,
  updateStaff,
  getInfoByIdNumberAndDeptId,
  freeze,
  unfreeze,
  archive,
  resign,
  rescindResign
} from '@/api/profile/staff';
import { StaffVO, StaffQuery, StaffForm } from '@/api/profile/staff/types';
import { DeptTreeVO, DeptVO } from '@/api/system/dept/types';
import api from '@/api/system/user';
import { optionselect } from '@/api/system/post';
import { RoleVO } from '@/api/system/role/types';
import { getRole, listRole } from '@/api/system/role';
import { checkPermi } from '@/utils/permission';
import { getToken } from '@/utils/auth';
import { globalHeaders } from '@/utils/request';
import { PostVO } from '@/api/system/post/types';

const { proxy } = getCurrentInstance() as ComponentInternalInstance;
const {sys_user_sex, pro_main_post, pro_employee_status, pro_is_supervisor, pro_position_list} = toRefs<any>(
  proxy?.useDict('sys_user_sex', 'pro_main_post', 'pro_employee_status', 'pro_is_supervisor', 'pro_position_list')
);

const staffList = ref<StaffVO[]>([]);
const buttonLoading = ref(false);
const loading = ref(true);
const showSearch = ref(true);
const ids = ref<Array<string | number>>([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);
const deptName = ref('');
const DeptOptions = ref<DeptTreeVO[]>([]);
const postOptions = ref<PostVO[]>([]);
const queryFormRef = ref<ElFormInstance>();
const staffFormRef = ref<ElFormInstance>();
const enabledDeptOptions = ref<DeptTreeVO[]>([]);
//是否显示员工号一行的响应数据
const showEmployeeNumberField = ref(false);
const deptTreeRef = ref<ElTreeInstance>();
const uploadRef = ref<ElUploadInstance>();
const dialog = reactive<DialogOption>({
  visible: false,
  title: ''
});
/*** 员工档案及导入参数 */
const upload = reactive<ImportOption>({
  // 是否显示弹出层（用户导入）
  open: false,
  // 弹出层标题（用户导入）
  title: '',
  // 是否禁用上传
  isUploading: false,
  // 是否更新已经存在的用户数据
  updateSupport: 0,
  // 设置上传的请求头部
  headers: globalHeaders(),
  // 上传的地址
  url: import.meta.env.VITE_APP_BASE_API + '/profile/staff/importData'
});
const initFormData: StaffForm = {
  proStaffId: undefined,
  name: undefined,
  englishName: undefined,
  sex: undefined,
  idCardNumber: undefined,
  phonenumber: undefined,
  phonenumber1: undefined,
  employeeNumber: undefined,
  status: undefined,
  deptId: undefined,
  basicSalary: undefined,
  actualSalary: undefined,
  salaryCost: undefined,
  isMainPost: undefined,
  postId: undefined,
  hireDate: undefined,
  dimissionDate: undefined,
  position: undefined,
  isSupervisor: undefined,
  email: undefined,
  extensionNumber: undefined,
  officeLocation: undefined,
  isFrozen: undefined,
  deptNumber: undefined,
  loginNumber: undefined
};
const data = reactive<PageData<StaffForm, StaffQuery>>({
  form: { ...initFormData },
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    name: undefined,
    englishName: undefined,
    sex: undefined,
    idCardNumber: undefined,
    phonenumber: undefined,
    phonenumber1: undefined,
    employeeNumber: undefined,
    status: undefined,
    deptLevel: undefined,
    deptId: undefined,
    basicSalary: undefined,
    actualSalary: undefined,
    salaryCost: undefined,
    isMainPost: undefined,
    postId: undefined,
    hireDate: undefined,
    dimissionDate: undefined,
    position: undefined,
    isSupervisor: undefined,
    email: undefined,
    extensionNumber: undefined,
    officeLocation: undefined,
    isFrozen: undefined,
    deptNumber: undefined,
    loginNumber: undefined
  },
  rules: {
    name: [
      { required: true, message: '用户名称不能为空', trigger: 'blur' },
      {
        min: 2,
        max: 20,
        message: '用户名称长度必须介于 2 和 20 之间',
        trigger: 'blur'
      }
    ],
    idCardNumber: [
      { required: true, message: '身份证号不能为空', trigger: 'blur' },
      { pattern: /^\d{17}[\dXx]$/, message: '身份证号必须为18位且格式正确', trigger: 'blur' }
    ],
    employeeNumber: [
      {
        validator: (rule: any, value: any, callback: any) => {
          // 只有当 employeeNumber 有值时才验证
          if (value && !/^\d{4}$/.test(value)) {
            callback(new Error('员工工号必须为4位数字'));
          } else {
            callback();
          }
        },
        trigger: 'blur'
      }
    ],
    deptId: [{ required: true, message: '归属部门不能为空', trigger: 'blur' }],
    email: [
      {
        type: 'email',
        message: '请输入正确的邮箱地址',
        trigger: ['blur', 'change']
      }
    ],
    phoneNumber: [
      {
        pattern: /^1[3456789][0-9]\d{8}$/,
        message: '请输入正确的手机号码',
        trigger: 'blur'
      }
    ]
  }
});

const { queryParams, form, rules } = toRefs(data);

/**文件上传中处理 */
const handleFileUploadProgress = () => {
  upload.isUploading = true;
};

/** 文件上传成功处理 */
const handleFileSuccess = (response: any, file: UploadFile) => {
  upload.open = false;
  upload.isUploading = false;
  uploadRef.value?.handleRemove(file);
  ElMessageBox.alert("<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" + response.msg + '</div>', '导入结果', {
    dangerouslyUseHTMLString: true
  });
  getList();
};

/** 提交上传文件 */
function submitFileForm() {
  uploadRef.value?.submit();
}

/**下载模板方法*/
const handleDownloadTemplate = () => {
  proxy?.download('/profile/staff/importTemplate', {}, `profile_staff_template_${new Date().getTime()}.xlsx`);
};

/** 导入按钮操作 */
const handleImport = () => {
  upload.title = '员工档案导入';
  upload.open = true;
};

/** 离职操作 */
const handleResign = async (row?: StaffForm) => {
  try {
    // 确认对话框
    await proxy?.$modal.confirm('确认将该员工设置为离职状态吗？');

    // 构造离职数据
    const resignData = {
      proStaffId: row?.proStaffId, // 主键ID
      idCardNumber: row?.idCardNumber, // 身份证号
      phonenumber: row?.phonenumber, //手机号码
      dimissionDate: new Date().toISOString().split('T')[0] // 离职日期设为当前时间
    };

    const res = await resign(resignData);

    if (res.code === 200) {
      proxy?.$modal.msgSuccess('设置员工离职成功');
      await getList(); // 刷新列表
    } else {
      proxy?.$modal.msgError(res.msg || '设置员工离职失败');
    }
  } catch (error) {
    // 用户取消操作
    if (error === 'cancel') {
      return;
    }
    console.error('离职操作失败:', error);
    proxy?.$modal.msgError('设置员工离职失败，请稍后重试');
  }
};

/** 恢复职位操作 */
const handleRescindResign = async (row?: StaffForm) => {
  try {
    // 确认对话框
    await proxy?.$modal.confirm('确认恢复该员工的职位吗？');
    // 构造恢复职位的数据
    const rescindData = {
      proStaffId: row?.proStaffId, // 主键ID
      idCardNumber: row?.idCardNumber, // 身份证号
      phonenumber: row?.phonenumber, //手机号码
      deptId: row?.deptId, //部门Id
      hireDate: new Date().toISOString().split('T')[0] // 入职日期设为当前时间
    };
    const res = await rescindResign(rescindData);
    if (res.code === 200) {
      proxy?.$modal.msgSuccess('恢复职位成功');
      await getList(); // 刷新列表
    } else {
      proxy?.$modal.msgError(res.msg || '恢复职位失败');
    }
  } catch (error) {
    // 用户取消操作
    if (error === 'cancel') {
      return;
    }
    console.error('恢复职位操作失败:', error);
    proxy?.$modal.msgError('恢复职位失败，请稍后重试');
  }
};

/** 员工号输入框失去焦点时的处理 */
const handleEmployeeNumberBlur = () => {
  // 如果员工号为空，并且不是新增模式，则隐藏输入框
  if (!form.value.employeeNumber && form.value.proStaffId) {
    showEmployeeNumberField.value = false;
  }
};

/**单击节点事件 - 切换部门选择状态 */
const handleNodeClick = async (data: DeptVO) => {
  // 如果点击的是当前已选中的部门，则取消选择（显示所有员工）
  if (queryParams.value.deptId === data.id) {
    queryParams.value.deptId = undefined;
    deptTreeRef.value?.setCurrentKey(null);
    postOptions.value=[];// 取消树节点选中状态
  } else {
    // 选择新的部门
    queryParams.value.deptId = data.id;
    const response = await optionselect(data.id);
    postOptions.value = response.data;
  }
  handleQuery();
};

/**
 * 身份证输入框失去焦点时的处理
 */
const handleIdCardBlur = async () => {
  // 只有当部门已经选好，且在该部门下输入了身份证，且是新增模式时，才触发查询
  if (form.value.idCardNumber && !form.value.proStaffId) {
    // 复用查询逻辑，但不需要重新加载岗位列表（因为部门没变）
    const requestData = {
      idCardNumber: form.value.idCardNumber,
    };

    try {
      const res = await getInfoByIdNumberAndDeptId(requestData as any);
      if (res.code === 200 && res.data) {
        proxy?.$modal.confirm('检测到该员工在该部门的历史档案信息，是否自动填充？').then(() => {
          Object.assign(form.value, res.data);
          form.value.proStaffId = undefined;
          proxy?.$modal.msgSuccess('信息填充成功');
        });
      }
    } catch (e) { /* ignore */ }
  }
};

/**
 * 部门下拉框 Change 事件处理
 * 功能：
 * 1. 级联加载岗位列表
 * 2. 根据[身份证号+部门]尝试检索并回填旧档案
 */
const handleDeptChange = async (deptId: number | string) => {
  // ==================== 第一部分：处理岗位联动 (原 handleDeptChange) ====================

  // 1. 确保表单的 deptId 被更新 (防止部分 UI 组件 v-model 更新滞后)
  form.value.deptId = deptId;

  // 2. 清空已选的岗位 (因为部门变了，旧的岗位不再有效)
  form.value.postId = "";

  // 3. 获取新部门对应的岗位列表
  try {
    const response = await optionselect(deptId);
    postOptions.value = response.data;
  } catch (error) {
    console.error("获取岗位列表失败", error);
    // 如果岗位都加载失败，后面的回填也没有意义，建议直接返回或者继续执行看需求
  }
  // ==================== 第二部分：尝试回填档案 (原 handleFetchStaffInfo) ====================
  // 1. 基础校验：
  //   - 必须有身份证号 (idCardNumber)
  //   - 必须是新增模式 (没有 proStaffId)，如果是修改模式不应该覆盖数据
  if (!form.value.idCardNumber || form.value.proStaffId) {
    return;
  }
  // 2. 构造请求参数
  const requestData = {
    idCardNumber: form.value.idCardNumber,
    deptId: deptId
  };
  try {
    const res = await getInfoByIdNumberAndDeptId(requestData as any);
    // 3. 如果后端返回了有效数据，询问用户是否填充
    if (res.code === 200 && res.data) {
      proxy?.$modal
        .confirm('检测到该员工在该部门的历史档案信息，是否自动填充？')
        .then(() => {
          // 4. 自动填充数据
          // 注意：此时 postOptions 已经在第一部分加载完毕，
          // 如果 res.data 中包含 postIds，Vue 会自动在下拉框中回显选中状态
          Object.assign(form.value, res.data);
          // 5. 【重要】清空主键，确保保存时是"insert"而不是"update"
          form.value.proStaffId = undefined;
          proxy?.$modal.msgSuccess('历史信息填充成功');
        })
        .catch(() => {
          console.log('用户取消自动填充');
          // 用户取消时，保留 postIds = [] 的状态即可
        });
    }
  } catch (error) {
    // 查不到数据或报错，静默失败，不打扰用户
    console.log('未查询到历史档案或请求异常', error);
  }
};

/**查询部门树结构**/
const getDeptTree = async () => {
  const res = await api.deptTreeSelect();
  DeptOptions.value = res.data;
  enabledDeptOptions.value = filterDisabledDept(res.data);
};

/** 过滤禁用的部门 */
const filterDisabledDept = (deptList: DeptTreeVO[]) => {
  return deptList.filter((dept) => {
    if (dept.disabled) {
      return false;
    }
    if (dept.children && dept.children.length) {
      dept.children = filterDisabledDept(dept.children);
    }
    return true;
  });
};

/** 查询员工档案列表 */
const getList = async () => {
  loading.value = true;
  const res = await listStaff(queryParams.value);
  staffList.value = res.rows;
  total.value = res.total;
  loading.value = false;
};

/** 取消按钮 */
const cancel = () => {
  reset();
  dialog.visible = false;
};

/** 表单重置 */
const reset = () => {
  form.value = { ...initFormData };
  staffFormRef.value?.resetFields();
};

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
};

/** 重置按钮操作 */
const resetQuery = () => {
  queryFormRef.value?.resetFields();
  // 清空部门ID
  queryParams.value.deptId = undefined;
  // 取消部门树的选中状态
  deptTreeRef.value?.setCurrentKey(null);
  postOptions.value=[];
  handleQuery();
  getDeptTree();
};

/** 多选框选中数据 */
const handleSelectionChange = (selection: StaffVO[]) => {
  ids.value = selection.map((item) => item.proStaffId);
  single.value = selection.length != 1;
  multiple.value = !selection.length;
};

/** 新增按钮操作 */
const handleAdd = () => {
  reset();
  // 新增时默认不显示员工号字段
  showEmployeeNumberField.value = false;
  dialog.visible = true;
  dialog.title = '添加员工档案';
};

/** 修改按钮操作 */
const handleUpdate = async (row?: StaffVO) => {
  loading.value = true; // 开启加载
  try {
    reset();
    const _proStaffId = row?.proStaffId || ids.value[0];
    const res = await getStaff(_proStaffId);
    Object.assign(form.value, res.data);
    showEmployeeNumberField.value = !!form.value.employeeNumber;
    if (row?.deptId) {
      const deptResponse = await optionselect(row.deptId);
      postOptions.value = deptResponse.data;
      form.value.postId = '';
    } else {
      postOptions.value = [];
      form.value.postId = '';
    }
    dialog.visible = true;
    dialog.title = '修改员工档案';
  } catch (error) {
    console.error('修改员工档案加载失败:', error);
    ElMessage.error('加载员工信息失败，请重试');
  } finally {
    loading.value = false; // 关闭加载
  }
};

/**将档案归档*/
const handleArchive = async (row?: StaffForm) => {
  const res = await archive(row);
  if (res.code === 200) {
    proxy?.$modal.msgSuccess('员工档案归档成功');
    await getList();
  } else proxy?.$modal.msgError(res.msg || '员工档案归档失败');
};

/**冻结&解除冻结*/
const handleToggleFreeze = async (row?: StaffForm) => {
  try {
    if (row?.isFrozen === '1') {
      // 当前是冻结状态，执行解除冻结
      const res = await unfreeze(row);
      if (res.code === 200) {
        proxy?.$modal.msgSuccess('解除冻结成功');
        await getList();
      } else if (res.code === 2001) {
        proxy?.$modal.msgWarning('该员工档案已存在，无法解除冻结');
      } else {
        proxy?.$modal.msgError(res.msg || '解除冻结失败');
      }
    } else {
      // 当前是未冻结状态，执行冻结
      const res = await freeze(row);
      if (res.code === 200) {
        proxy?.$modal.msgSuccess('员工档案冻结成功');
        await getList();
      } else {
        proxy?.$modal.msgError(res.msg || '员工档案冻结失败');
      }
    }
  } catch (error) {
    console.error('操作失败:', error);
    proxy?.$modal.msgError('操作失败，请稍后重试');
  }
};

/** 提交按钮 */
const submitForm = () => {
  staffFormRef.value?.validate(async (valid: boolean) => {
    if (valid) {
      buttonLoading.value = true;
      if (form.value.proStaffId) {
        await updateStaff(form.value).finally(() => (buttonLoading.value = false));
      } else {
        await addStaff(form.value).finally(() => (buttonLoading.value = false));
      }
      proxy?.$modal.msgSuccess('操作成功');
      dialog.visible = false;
      await getList();
    }
  });
};

/**归档按钮*/
const archiveForm = async () => {
  const res = await archive(form.value);
  if (res.code === 200) {
    proxy?.$modal.msgSuccess('员工档案归档成功');
    await getList();
  } else proxy?.$modal.msgError(res.msg || '员工档案归档失败');
};

/** 删除按钮操作 */
const handleDelete = async (row?: StaffVO) => {
  const _proStaffIds = row?.proStaffId || ids.value;
  await proxy?.$modal.confirm('是否确认删除员工档案编号为"' + _proStaffIds + '"的数据项？').finally(() => (loading.value = false));
  await delStaff(_proStaffIds);
  proxy?.$modal.msgSuccess('删除成功');
  await getList();
};

/** 导出按钮操作 */
const handleExport = () => {
  proxy?.download(
    'profile/staff/export',
    {
      ...queryParams.value
    },
    `profile_staff_${new Date().getTime()}.xlsx`
  );
};

onMounted(() => {
  getList();
  getDeptTree();
});
</script>
