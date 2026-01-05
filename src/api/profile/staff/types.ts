export interface StaffVO {
  /**
   * 档案id
   */
  proStaffId: string | number;

  /**
   * 员工姓名
   */
  name: string;

  sex: string;

  /**
   * 员工英文名
   */
  englishName: string;

  /**
   * 身份证号
   */
  idCardNumber: string | number;

  /**
   * 手机号码
   */
  phonenumber: string;

  /**
   * 备用手机号码
   */
  phonenumber1: string;

  /**
   * 员工工号
   */
  employeeNumber: string;

  /**
   * 在职状态
   */
  status: string;

  /**
   * 部门
   */
  deptName: string;

  /**
   * 部门层级
   */
  deptLevel: string;

 /* /!**
   * 部门id
   *!*/
  deptId: string | number;

  /**
   * 基本工资
   */
  basicSalary: number;

  /**
   * 实发工资
   */
  actualSalary: number;

  /**
   * 工资成本
   */
  salaryCost: number;

  /**
   * 是否主身份
   */
  isMainPost: string;

  /*/!**
   * 岗位id
   **/
  postId: string | number;

  /**
   * 岗位
   */
  postName: string;

  /**
   * 入职日期
   */
  hireDate: string;

  /**
   * 离职日期
   */
  dimissionDate: string;

  /*/!**
   * 职位id
   *!/
  positionId: string | number;*/

  /**
   * 职位
   */
  position: string;

  /**
   * 是否主管
   */
  isSupervisor: string;

  /**
   * 邮箱
   */
  email: string;

  /**
   * 分机号
   */
  extensionNumber: string;

  /**
   * 办公地点
   */
  officeLocation: string;

  /**
   * 冻结状态
   */
  isFrozen: string;

  /**
   * 部门号
   */
  deptNumber: string;

  /**
   * 登录号
   */
  loginNumber: string;
}

export interface StaffForm extends BaseEntity {
  /**
   * 档案id
   */
  proStaffId?: string | number;

  /**
   * 员工姓名
   */
  name?: string;

  /**
   * 员工性别
   */
  sex?: string;

  /**
   * 员工英文名
   */
  englishName?: string;

  /**
   * 身份证号
   */
  idCardNumber?: string | number;

  /**
   * 手机号码
   */
  phonenumber?: string;

  /**
   * 备用手机号码
   */
  phonenumber1?: string;

  /**
   * 员工工号
   */
  employeeNumber?: string;

  /**
   * 在职状态
   */
  status?: string;

  /**
   * 部门id
   */
  deptId?: string | number;

  /**
   * 基本工资
   */
  basicSalary?: number;

  /**
   * 实发工资
   */
  actualSalary?: number;

  /**
   * 工资成本
   */
  salaryCost?: number;

  /**
   * 是否主岗位
   */
  isMainPost?: string;

  /**
   * 岗位id
   */
  postId?: string | number;

  /**
   * 入职日期
   */
  hireDate?: string;

  /**
   * 离职日期
   */
  dimissionDate?: string;

  /**
   * 职位
   */
  position?: string | number;

  /**
   * 是否主管
   */
  isSupervisor?: string;

  /**
   * 邮箱
   */
  email?: string;

  /**
   * 分机号
   */
  extensionNumber?: string;

  /**
   * 办公地点
   */
  officeLocation?: string;

  /**
   * 冻结状态
   */
  isFrozen?: string;

  /**
   * 部门号
   */
  deptNumber?: string;

  /**
   * 登录号
   */
  loginNumber?: string;

}

export interface StaffQuery extends PageQuery {

  /**
   * 员工姓名
   */
  name?: string;

  /**
   * 员工英文名
   */
  englishName?: string;

  sex?: string;


  /**
   * 身份证号
   */
  idCardNumber?: string | number;

  /**
   * 手机号码
   */
  phonenumber?: string;

  /**
   * 备用手机号码
   */
  phonenumber1?: string;

  /**
   * 员工工号
   */
  employeeNumber?: string;

  /**
   * 在职状态
   */
  status?: string;

  /**
   * 部门层级
   */
  deptLevel?: string;

  /**
   * 部门id
   */
  deptId?: string | number;

  /**
   * 基本工资
   */
  basicSalary?: number;

  /**
   * 实发工资
   */
  actualSalary?: number;

  /**
   * 工资成本
   */
  salaryCost?: number;

  /**
   * 是否主岗位
   */
  isMainPost?: string;

  /**
   * 岗位id
   */
  postId?: string | number;

  /**
   * 入职日期
   */
  hireDate?: string;

  /**
   * 离职日期
   */
  dimissionDate?: string;

  /**
   * 职位id
   */
  position?: string | number;

  /**
   * 是否主管
   */
  isSupervisor?: string;

  /**
   * 邮箱
   */
  email?: string;

  /**
   * 分机号
   */
  extensionNumber?: string;

  /**
   * 办公地点
   */
  officeLocation?: string;

  /**
   * 冻结状态
   */
  isFrozen?: string;

  /**
   * 部门号
   */
  deptNumber?: string;

  /**
   * 登录号
   */
  loginNumber?: string;

  /**
   * 日期范围参数
   */
  params?: any;
}
