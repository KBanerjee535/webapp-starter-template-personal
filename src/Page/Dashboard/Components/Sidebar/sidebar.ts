import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';
import routes from 'Lib/Routes/Routes';
import { mediaManagementRoute } from 'Page/Dashboard/Media/media-management-route';
import { postManagementRoute } from 'Page/Dashboard/Posts/posts-management-route';
import { roleManagementRoute } from 'Page/Dashboard/RoleManagement/role-management-route';
import { subscriptionPlanManagementRoute } from 'Page/Dashboard/Subscription/Plan/subscription-plan-management-routes';
import { workspaceManagementRoute } from 'Page/Dashboard/Workspace/workspace-management-routes';

export interface SidebarItem {
  label: string;
  activeMenuPath: string;
  link: string;
  privilegeGroup?: PrivilegeGroup;
  privilegeName?: PrivilegeName;
  children?: SidebarItem[];
}

export const sidebarData: SidebarItem[] = [
  {
    label: 'Dashboard',
    activeMenuPath: routes.dashboard.dashboard.path,
    link: routes.dashboard.dashboard.path,
  },
  {
    label: 'Post',
    activeMenuPath: postManagementRoute.path,
    link: postManagementRoute.postManagementList.path,
    privilegeGroup: PrivilegeGroup.Post,
    privilegeName: PrivilegeName.Read,

    children: [
      {
        label: 'Post List',
        activeMenuPath: postManagementRoute.path,
        link: postManagementRoute.postManagementList.path,
        privilegeGroup: PrivilegeGroup.Post,
        privilegeName: PrivilegeName.Read,
      },
      {
        label: 'Create Post',
        activeMenuPath: postManagementRoute.addPost.path,
        link: postManagementRoute.addPost.path,
        privilegeGroup: PrivilegeGroup.Post,
        privilegeName: PrivilegeName.Create,
      },
    ],
  },
  {
    label: 'Workspace',
    activeMenuPath: workspaceManagementRoute.path,
    link: workspaceManagementRoute.worksapceManagementList.path,
    privilegeGroup: PrivilegeGroup.Workspace,
    privilegeName: PrivilegeName.Read,
  },
  {
    label: 'Media',
    activeMenuPath: mediaManagementRoute.path,
    link: mediaManagementRoute.mediaManagementList.path,
    privilegeGroup: PrivilegeGroup.Media,
    privilegeName: PrivilegeName.Read,

    children: [
      {
        label: 'File List',
        activeMenuPath: mediaManagementRoute.mediaFileManagementList.path,
        link: mediaManagementRoute.mediaFileManagementList.path,
        privilegeGroup: PrivilegeGroup.Media,
        privilegeName: PrivilegeName.Read,
      },
      {
        label: 'Folder List',
        activeMenuPath: mediaManagementRoute.mediaFolderManagementList.path,
        link: mediaManagementRoute.mediaFolderManagementList.path,
        privilegeGroup: PrivilegeGroup.Media,
        privilegeName: PrivilegeName.Read,
      },
    ],
  },
  {
    label: 'Role',
    activeMenuPath: roleManagementRoute.path,
    link: roleManagementRoute.roleManagementList.path,
    privilegeGroup: PrivilegeGroup.Role,
    privilegeName: PrivilegeName.Read,
  },
  {
    label: 'Subscription',
    activeMenuPath: subscriptionPlanManagementRoute.path,
    link: subscriptionPlanManagementRoute.subscriptionPlanList.path,
    privilegeGroup: PrivilegeGroup.Subscription,
    privilegeName: PrivilegeName.Read,
  },
  {
    label: 'Settings',
    activeMenuPath: routes.dashboard.settings.path,
    link: routes.dashboard.settings.path,
    privilegeGroup: PrivilegeGroup.AppSettings,
    privilegeName: PrivilegeName.Read,
  },
  {
    label: 'Profile',
    activeMenuPath: routes.dashboard.me.path,
    link: routes.dashboard.me.path,
  },
];
