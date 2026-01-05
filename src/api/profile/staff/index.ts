import request from '@/utils/request';
import { AxiosPromise } from 'axios';
import { StaffVO, StaffForm, StaffQuery } from '@/api/profile/staff/types';

/**
 * 查询员工档案列表
 * @param query
 * @returns {*}
 */

export const listStaff = (query?: StaffQuery): AxiosPromise<StaffVO[]> => {
  return request({
    url: '/profile/staff/list',
    method: 'get',
    params: query
  });
};

/**
 * 查询员工档案详细
 * @param proStaffId
 */
export const getStaff = (proStaffId: string | number): AxiosPromise<StaffForm> => {
  return request({
    url: '/profile/staff/' + proStaffId,
    method: 'get'
  });
};

/**
 * 新增员工档案
 * @param data
 */
export const addStaff = (data: StaffForm) => {
  return request({
    url: '/profile/staff',
    method: 'post',
    data: data
  });
};

/**
 * 修改员工档案
 * @param data
 */
export const updateStaff = (data: StaffForm) => {
  return request({
    url: '/profile/staff',
    method: 'put',
    data: data
  });
};

/**
 * 删除员工档案
 * @param proStaffId
 */
export const delStaff = (proStaffId: string | number | Array<string | number>) => {
  return request({
    url: '/profile/staff/' + proStaffId,
    method: 'delete'
  });
};

/**
 * 根据员工身份证号和部门id查询符合条件的员工
 */
export const getInfoByIdNumberAndDeptId = (data: StaffForm) => {
  return request({
    url: '/profile/staff/getInfo',
    method: 'post',
    data: data
  });
};

/**
 * 冻结指定用户
 */
export const freeze = (data: StaffForm) => {
  return request({
    url: '/profile/staff/freeze',
    method: 'post',
    data: data
  });
};

/**
 * 解除指定档案的冻结
 * @param data
 */
export const unfreeze = (data: StaffForm) => {
  return request({
    url: '/profile/staff/unfreeze',
    method: 'post',
    data: data
  });
};

/**
 * 将某档案归档
 * @param data
 */
export const archive = (data: StaffForm) => {
  return request({
    url: '/profile/staff/archive',
    method: 'post',
    data: data
  });
};

/**
 * 某员工离职
 * @param data
 */
export const resign = (data: StaffForm) => {
  return request({
    url: '/profile/staff/resign',
    method: 'post',
    data: data
  });
};

/**
 * 恢复某员工职位
 * @param data
 */
export const rescindResign = (data: StaffForm) => {
  return request({
    url: '/profile/staff/rescind/resign',
    method: 'post',
    data: data
  });
};



