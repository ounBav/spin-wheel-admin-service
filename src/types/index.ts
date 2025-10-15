export enum StatusEnum {
  ACTIVE = "Active",
  INACTIVE = "InActive"
}

export enum PrizeTypeEnum {
  MANUAL = "Manual",
  AUTOMATIC = "Automatic"
}

export enum OrientationTypeEnum {
  HORIZONTAL = "horizontal",
  VERTICAL = "vertical"
}

export enum BackgroundTypeEnum {
  IMAGE="IMAGE",
  COLOR="COLOR"
}

export interface User {
  id: number
  name: string
  username: string
  password?: string
  email: string
  status: StatusEnum
  createdAt?: string
  updatedAt?: string
  deletedAt?: string
  avatarUrl?: string
}

export interface Role {
  id: number
  name: string
  description: string
  status: StatusEnum
}

export interface Permission {
  id: number
  name: string
  description: string
  status: StatusEnum
}

export interface Prize {
  id: number
  name: string
  imageUrl: string
  percentage: number
  prizeType: PrizeTypeEnum
  status: StatusEnum
}

export interface Configuration {
  id: number
  durationFrom: string
  durationTo: string
  orientationType: OrientationTypeEnum
}

export interface Appearance {
  id: number
  firstColor: string
  secondColor: string
  logoUrl: string
  background: string
  backgroundType: BackgroundTypeEnum
}
