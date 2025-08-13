import axiosPrivate from "../axiosPrivate"
import { axiosPublic } from "../axiosPublic"
import axiosUploadsPrivate from "../axiosUploadsPrivate"

export async function getProfileInfo(walletAddr: string, userId: any) {
  const userIdStr = encodeURIComponent(JSON.stringify(userId))
  const result = await axiosPublic.get(`/user/get_profile?walletAddr=${walletAddr}&userId=${userIdStr}`)
  return result.data
}

export async function updateProfile(uploadProfileImage: File | null, username: string, bio: string) {
  // console.log('updateProfile data', uploadProfileImage, username, bio)
  const formData = new FormData();
    formData.append("avatar", uploadProfileImage);
    formData.append("username", username);
    formData.append("bio", bio);

  const result = await axiosPrivate.put('/user/update_profile', formData)

  // console.log("result === ", result)

  if (result.data.avatar) {
    const uploadFormData = new FormData()
    uploadFormData.append('avatar', uploadProfileImage)
    uploadFormData.append('avataruri', result.data.avatar)
    uploadFormData.append('oldavatar', result.data.oldavatar)
    const response = await axiosUploadsPrivate.put('/user/update_profile', uploadFormData);
  }

  return result.data
}

export async function getFollowings(userId: any) {
  const userIdStr = encodeURIComponent(JSON.stringify(userId))
  const result = await axiosPublic.get(`/user/get_followings?userId=${userIdStr}`)
  return result.data
}

export async function setFollow(_id: any) {
  const result = await axiosPrivate.post(`/user/follow`, { followingId: _id })
  return result.data
}

export async function setUnFollow(_id: any) {
  const result = await axiosPrivate.post(`/user/unfollow`, { followingId: _id })
  return result.data
}

export async function uploadProfileInfo(formData: any) {
  const result = await axiosUploadsPrivate.put('/user/upload_profile', formData)
  return result.data
}

export async function getUsersInfo() {
  const result = await axiosPublic.get(`/user/get_users_info`)
  return result.data
}

export async function updateUserInfo(connectedwallet: string, addr: string, newname: string, newtype: string, ban: boolean) {
  const result = await axiosPrivate.put('/user/update_user_info', {connectedwallet, addr, newname, newtype, ban})
  return result.data
}

export async function createCoupon(connectedwallet: string, name: string, code: string, date: number, perlimit: number, infaddr: string, benefit: number, infname: string, infbenefit: number) {
  const result = await axiosPrivate.put('/user/create_coupon', {connectedwallet, name, code, date, perlimit, infaddr, benefit, infname, infbenefit})
  return result.data
}

export async function getAllCouponInfo() {
  const result = await axiosPublic.get(`/user/get_all_coupon_info`)
  return result.data
}

export async function getCouponInfoByCode(code: string) {
  const result = await axiosPublic.get(`/user/get_coupon_info_by_code?code=${code}`)
  return result.data
}

export async function getCouponInfoByWallet(addr: string) {
  const result = await axiosPublic.get(`/user/get_coupon_info_by_wallet?addr=${addr}`)
  return result.data
}

export async function deleteCoupon(connectedwallet: string, id: string) {
  const result = await axiosPrivate.put('/user/delete_coupon', {connectedwallet, id})
  return result.data
}

export async function getCouponTradeInfo(addr: string) {
  const result = await axiosPublic.get(`/user/get_coupon_trade_info?addr=${addr}`)
  return result.data
}

export async function getUserInfo(addr: string) {
  const result = await axiosPublic.get(`/user/get_user_info?addr=${addr}`)
  return result.data
}

export async function getProfitInfo(addr: string) {
  const result = await axiosPublic.get(`/user/get_profit_info?addr=${addr}`)
  return result.data
}

export async function submitInfluencerRequest(formData: any) {
  const result = await axiosPublic.post('/user/submit_inf_req', formData)
  return result.data
}