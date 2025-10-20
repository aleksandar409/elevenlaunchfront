import { approve } from "@solana/spl-token"
import axiosPrivate from "../axiosPrivate"
import { axiosPublic } from "../axiosPublic"
import axiosUploadsPrivate from "../axiosUploadsPrivate"

export async function uploadMetadata(logoFile: File, metadata: any) {
  // console.log('uploadMetadata---', logoFile, whitePaperFile, metadata, mintAddr)
  const formData = new FormData()
  formData.append('logo', logoFile)
  formData.append('metadata', metadata)
  // formData.append('mintaddr', mintAddr)

  const response = await axiosPublic.post('/token/upload_metadata', formData);
  return response.data;
}

export async function updateToken(
  name: string,
  ticker: string,
  desc: string,
  logo: string,
  twitter: string | undefined,
  telegram: string | undefined,
  website: string | undefined,
  mintAddr: string,
  totalsupply: number,
  decimals: number,
  tradingFee: number,
  type: string,
  slotPrice: number,
  tokenPerSlot: number,
  numberOfSlots: number,
  initialLiquidity: number,
  vestingSchedule: string,
  enableTransferHook: boolean,
  requireStaking: boolean,
  revokeMintAuth: boolean,
  revokeFreezeAuth: boolean,
  revokeUpdateAuth: boolean,
  burnLpTokens: boolean,
  tokenHold: number,
  tokenShare: number,
  feeDestination: string,
  // shared launch
  targetAmount: number,
  tradingPoolPercent: number,
  minBuyin: number,
  maxBuyin: number,
  creatorBuyinShared: number,
  launchMode: string,
  participantsShare: number,
  priceBySol: number,
  startDate: string,
  endDate: string
) {
  const result = await axiosPrivate.put(`/token/update_token`, {
    name,
    ticker,
    desc,
    logo,
    twitter,
    telegram,
    website,
    mintAddr,
    totalsupply,
    decimals,
    tradingFee,
    type,
    slotPrice,
    tokenPerSlot,
    numberOfSlots,
    initialLiquidity,
    vestingSchedule,
    enableTransferHook,
    requireStaking,
    revokeMintAuth,
    revokeFreezeAuth,
    revokeUpdateAuth,
    burnLpTokens,
    tokenHold,
    tokenShare,
    feeDestination,
    // shared launch
    targetAmount,
    tradingPoolPercent,
    minBuyin,
    maxBuyin,
    creatorBuyinShared,
    launchMode,
    participantsShare,
    priceBySol,
    startDate: startDate === '' ? '' : startDate + "Z",
    endDate: endDate === '' ? '' : endDate + "Z",
  });
  return result.data;
}

export async function findTokens(name: string, sort_condition: string, sort_order: string, nsfw: number, coin_type: string, live_time: string) {
  const result = await axiosPublic.get(`/token/find_tokens?name=${name}&sort_condition=${sort_condition.replace('sort: ', '')}&sort_order=${sort_order.replace('Order: ', '')}&include_nsfw=${nsfw}&coin_type=${coin_type}&live_time=${live_time}`)
  // console.log('findTokens--::::::::--', result.data)
  return result.data
}

export async function getKing() {
  const result = await axiosPublic.get('/token/get_king_of_the_hill')
  return result.data
}

export async function getToken(mintAddr: string, userId: any) {
  const userIdStr = encodeURIComponent(JSON.stringify(userId))
  const result = await axiosPublic.get(`/token/get_token_info?mintAddr=${mintAddr}&userId=${userIdStr}`)
  // console.log('getToken---', result.data)
  return result.data
}

export async function getThreadData(mintAddr: string, userId: any) {
  const userIdStr = encodeURIComponent(JSON.stringify(userId))
  const result = await axiosPublic.get(`/token/get_thread_data?mintAddr=${mintAddr}&userId=${userIdStr}`)
  return result.data
}

export async function reply(mintAddr: string, comment: string, imageFile: File | null) {
  const formData = new FormData()
  if (imageFile)
    formData.append('image', imageFile)
  formData.append('mintAddr', mintAddr)
  formData.append('comment', comment)

  const result = await axiosPrivate.post('/token/reply', formData)

  // console.log("result === ", result)

  if (result.data.image) {
    const uploadFormData = new FormData()
    uploadFormData.append('image', imageFile)
    uploadFormData.append('imguri', result.data.image)
    const response = await axiosUploadsPrivate.put('/token/reply', uploadFormData);
  }

  return result
}

export async function likeReply(replyMentionId: string) {
  const result = await axiosPrivate.post('/token/reply_like', { replyMentionId })
  return result
}

export async function dislikeReply(replyMentionId: string) {
  const result = await axiosPrivate.post('/token/reply_dislike', { replyMentionId })
  return result
}

export async function mentionReply(replyMentionId: string, message: string, imageFile: File | null) {
  const formData = new FormData()
  if (imageFile)
    formData.append('image', imageFile)
  formData.append('replyMentionId', replyMentionId)
  formData.append('message', message)

  const result = await axiosPrivate.post('/token/reply_mention', formData)

  if (result.data.image) {
    const uploadFormData = new FormData()
    uploadFormData.append('image', imageFile)
    uploadFormData.append('imguri', result.data.image)
    const response = await axiosUploadsPrivate.put('/token/reply', uploadFormData);
  }
  
  return result
}

export async function trade(mintAddr: string, isBuy: boolean, baseAmount: number, quoteAmount: number, txhash: string, comment: string, infaddr: string, couponcode: string) {
  const result = await axiosPrivate.post(`/token/trade`, {
    mintAddr, isBuy, baseAmount, quoteAmount, txhash, comment, infaddr, couponcode
  });
  return result.data;
}

export async function getBuyers(mintAddr: string) {
  const result = await axiosPublic.get(`/token/get_buyers?mintAddr=${mintAddr}`)
  return result.data
}

export async function getTradeHistory(mintAddr: string) {
  const result = await axiosPublic.get(`/token/get_trade_hist?mintAddr=${mintAddr}`)
  return result.data
}

export async function getMarketId(baseMint: string, quoteMint: string) {
  const result = await axiosPublic.get(`/token/get_marketid?baseMint=${baseMint}&quoteMint=${quoteMint}`)
  return result.data
}

export async function getAllTradeHistory() {
  const result = await axiosPublic.get(`/token/get_all_trade_hist`)
  return result.data
}

export async function uploadTokenInfo(logoFile: File) {
  const formData = new FormData()
  formData.append('logo', logoFile)

  const response = await axiosUploadsPrivate.put('/token/upload_tokeninfo', formData);
  return response.data;
}

export async function createUtilityTokenRequest(
  name: string,
  ticker: string,
  desc: string,
  logo: File,
  twitter: string | undefined,
  telegram: string | undefined,
  website: string | undefined,
  whitepaper: string | undefined,
  totalsupply: number
) {
  // console.log('createUtilityTokenRequest---', name, ticker, desc, logo, twitter, telegram, website, whitepaper, totalsupply, livetime)
  const result = await axiosPrivate.put(`/token/utility_token_request`, {
    logo: logo.name, name, ticker, desc, twitter, telegram, website, whitepaper, totalsupply
  });
  // console.log('createUtilityTokenRequest---', result.data)

  if (result) {
    if (result.data.id) {
      const formData = new FormData()
      formData.append('logo', logo)
      formData.append('logoname', result.data.logo)

      const response = await axiosUploadsPrivate.put('/token/request_create_utility_token', formData);
      if (response) {
        return result.data;
      }
      return {id: 0, message: 'Failed to upload files'};
    }
    return result.data;
  }
  return {id: 0, message: 'Failed to register'};
}

export async function getUtilityTokenRequest() {
  const result = await axiosPrivate.get(`/token/get_utility_token_request`)
  return result.data
}

export async function getUtilityToken(id: string) {
  const result = await axiosPrivate.get(`/token/get_utility_token?approveid=${id}`)
  return result.data
}

export async function approveUtilityToken(id: string, user: string, tokenBondingAmount: number, tokenLiqAmount: number, hardcap: number, launchTime: number, isApproved: boolean) {
  const result = await axiosPrivate.put(`/token/approve_utility_token`, {
    id, user, tokenBondingAmount, tokenLiqAmount, hardcap, launchTime, approved: isApproved
  });
  return result.data;
}

export async function getDashboardValues() {
  const result = await axiosPublic.get(`/token/get_all_dashboard_value`)
  return result.data
}

export async function updateUtilityTokenLaunch(id: string, launch: boolean) {
  const result = await axiosPrivate.put(`/token/update_utility_token_launch`, {
    id, isLaunch: launch
  });
  return result.data;
}
