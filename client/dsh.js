// 统一从 DeepSeek Harness 提供的 UI primitives 取用基础组件：
// 弹窗、按钮、多选框、开关、分段控件、下拉菜单、标签、提示条等。
// 通过 package.json 的 dsh.client.inject 声明依赖，构建时作为 external 保留为
// require('@deepseek-ai/dsh-client-ui-primitives/client')，运行时由宿主模块表提供，
// 因此组件行为与宿主完全一致。
import * as primitives from '@deepseek-ai/dsh-client-ui-primitives/client'

export {
  Button,
  Switch,
  SegmentedControl,
  SegmentedTabs,
  Checkbox,
  Input,
  Modal,
  Menu,
  MenuItemButton,
  MenuGroup,
  MenuSurface,
  Pill,
  Tag,
  Tooltip,
  Toast,
  StateDot,
  focusWithoutRing,
} from '@deepseek-ai/dsh-client-ui-primitives/client'

export default primitives
