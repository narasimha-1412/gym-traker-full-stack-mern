import { createSvgIcon } from '@mui/material/utils'
import {
  mdiAccountCheck,
  mdiAccountMultipleOutline,
  mdiAccountOff,
  mdiAccountOutline,
  mdiAlertCircleOutline,
  mdiAlertOutline,
  mdiArmFlex,
  mdiArrowLeft,
  mdiArrowRight,
  mdiCheckCircleOutline,
  mdiChevronDown,
  mdiChevronUp,
  mdiClose,
  mdiCogOutline,
  mdiContentCopy,
  mdiDeleteOutline,
  mdiDotsVertical,
  mdiDumbbell,
  mdiEmailOutline,
  mdiEyeOffOutline,
  mdiEyeOutline,
  mdiInformationOutline,
  mdiKettlebell,
  mdiLockCheckOutline,
  mdiLockOutline,
  mdiLockPlusOutline,
  mdiLockReset,
  mdiLogout,
  mdiMagnify,
  mdiPencilOutline,
  mdiPlus,
  mdiRefresh,
  mdiStar,
  mdiText,
  mdiViewSplitHorizontal,
  mdiWeight,
  mdiWeightLifter,
} from '@mdi/js'

// Material Design Icons (same set as the Vue app), wrapped as MUI SvgIcon components
const icon = path => createSvgIcon(<path d={path} />, '')

export const AccountOutlineIcon = icon(mdiAccountOutline)
export const AddIcon = icon(mdiPlus)
export const ArmFlexIcon = icon(mdiArmFlex)
export const ArrowBackIcon = icon(mdiArrowLeft)
export const ArrowForwardIcon = icon(mdiArrowRight)
export const CheckCircleOutlineIcon = icon(mdiCheckCircleOutline)
export const ChevronDownIcon = icon(mdiChevronDown)
export const ChevronUpIcon = icon(mdiChevronUp)
export const CloseIcon = icon(mdiClose)
export const ContentCopyIcon = icon(mdiContentCopy)
export const DeleteOutlineIcon = icon(mdiDeleteOutline)
export const EditOutlinedIcon = icon(mdiPencilOutline)
export const EmailOutlinedIcon = icon(mdiEmailOutline)
export const ErrorOutlineIcon = icon(mdiAlertCircleOutline)
export const FitnessCenterIcon = icon(mdiDumbbell)
export const InfoOutlinedIcon = icon(mdiInformationOutline)
export const KettlebellIcon = icon(mdiKettlebell)
export const LockCheckOutlinedIcon = icon(mdiLockCheckOutline)
export const LockOutlinedIcon = icon(mdiLockOutline)
export const LockPlusOutlinedIcon = icon(mdiLockPlusOutline)
export const LockResetIcon = icon(mdiLockReset)
export const LogoutIcon = icon(mdiLogout)
export const MoreVertIcon = icon(mdiDotsVertical)
export const NotesIcon = icon(mdiText)
export const PeopleOutlineIcon = icon(mdiAccountMultipleOutline)
export const PersonIcon = icon(mdiAccountCheck)
export const PersonOffIcon = icon(mdiAccountOff)
export const PersonOutlineIcon = icon(mdiAccountOutline)
export const RefreshIcon = icon(mdiRefresh)
export const ScaleIcon = icon(mdiWeight)
export const SearchIcon = icon(mdiMagnify)
export const SettingsOutlinedIcon = icon(mdiCogOutline)
export const StarIcon = icon(mdiStar)
export const ViewSplitHorizontalIcon = icon(mdiViewSplitHorizontal)
export const VisibilityOffOutlinedIcon = icon(mdiEyeOffOutline)
export const VisibilityOutlinedIcon = icon(mdiEyeOutline)
export const WarningAmberIcon = icon(mdiAlertOutline)
export const WeightLifterIcon = icon(mdiWeightLifter)
