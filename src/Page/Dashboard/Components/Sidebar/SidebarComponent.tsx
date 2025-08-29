import { Link, useNavigate } from 'react-router-dom';
import { GoArrowSwitch } from 'react-icons/go';
import { ActionIcon, Box, Popover, Select, Tooltip, Burger } from '@mantine/core';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { CurrentUserWorkspace } from 'gql/graphql';
import { createStyles } from '@mantine/emotion';

import MenuLink from './MenuLink';
import appConfig from 'Lib/appConfig';
import routes from 'Lib/Routes/Routes';
import { dashboardRoutes } from 'Lib/Routes/DashboardRoutes';
import { successMessageToast } from 'Lib/toastMessages';
import { setCurrentWorkSpace } from 'Lib/Store/Workspace/workspace.slice';
import { getCurentUserLogin } from 'Page/Auth/Login/currentUserHelper';
import { sidebarData } from './sidebar';

export default function SidebarComponent({ opened, toggle }: { opened: boolean; toggle: () => void }) {
  const useStyles = createStyles((theme) => ({
    logoRow: {
      backgroundColor: theme.colors.primary[9],
      color: theme.colors.primary[0],

      '&:hover': {
        backgroundColor: theme.colors.primary[8],
      },
    },
  }));
  const { classes } = useStyles();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { currentWorkspace, workspaceList } = useAppSelector((state) => state.workspace);
  const privileges = useAppSelector((state) => state.user.privileges);

  const setCurrentWorkspace = (workspaceId: string) => {
    dispatch(setCurrentWorkSpace(workspaceList.find((workspace) => workspace.id === workspaceId) as CurrentUserWorkspace));
    successMessageToast('Workspace switched successfully');
    getCurentUserLogin();
    navigate(routes.dashboard.dashboard.path);
  };

  const findPermission = (PrivilegeName: string, PrivilegeGroup: string) => {
    return privileges?.some((privilege) => privilege.group === PrivilegeGroup && privilege.name === PrivilegeName);
  };

  return (
    <div
      className='flex flex-col sm:flex-row sm:justify-around'
      data-testid='dashboard-sidebar'>
      <div className='w-full'>
        <div className={`${classes.logoRow} flex items-center justify-between`}>
          <Link
            className={`flex items-center justify-start no-underline px-4 py-2 ${classes.logoRow}`}
            to={dashboardRoutes.me.fullPath}>
            <img
              src={appConfig.logoUrl}
              width={40}
              alt='logo'
            />
            <span className=' ml-4 text-2xl font-bold'>{appConfig.applicationName}</span>
          </Link>
          <Burger
            className={`mr-2`}
            color='white'
            opened={opened}
            onClick={toggle}
            hiddenFrom='sm'
            size='sm'
          />
        </div>

        <Box
          className='px-8 py-2'
          sx={(theme, u) => {
            return {
              backgroundColor: theme.colors.primary[0],
              color: theme.colors.primary[9],

              [u.dark]: {
                backgroundColor: theme.colors.primary[8],
                color: theme.colors.primary[0],
              },
            };
          }}>
          <Box
            data-testid='workspace-name'
            className='flex items-center justify-between'>
            <Tooltip
              label='Current Workspace'
              withArrow>
              <div>{currentWorkspace?.name || 'Select workspace'}</div>
            </Tooltip>
            <Popover
              width={200}
              position='right'
              withArrow
              shadow='md'>
              <Popover.Target>
                <ActionIcon
                  data-testid='change-workspace'
                  variant='default'>
                  <GoArrowSwitch size={20} />
                </ActionIcon>
              </Popover.Target>
              <Popover.Dropdown>
                <Select
                  data-testid='workspace-select'
                  onChange={(workspaceId) => workspaceId && setCurrentWorkspace(workspaceId)}
                  value={currentWorkspace?.id || null}
                  label='Change Workspace'
                  placeholder='Pick a workspace'
                  data={(workspaceList ?? []).map(({ id, name }) => ({
                    value: id,
                    label: name,
                  }))}
                />
              </Popover.Dropdown>
            </Popover>
          </Box>
        </Box>

        <nav className='mt-4 px-6'>
          {sidebarData.map((item) => {
            if (item.privilegeGroup && item.privilegeName) {
              if (!findPermission(item.privilegeName, item.privilegeGroup)) {
                return null;
              }
            }

            return (
              <MenuLink
                key={item.label}
                text={item.label}
                activeMenuPaths={item.activeMenuPath}
                link={item.link}>
                {item.children && item.children.length > 0 ? (
                  <div>
                    {item.children.map((child) => {
                      if (child.privilegeGroup && child.privilegeName) {
                        if (!findPermission(child.privilegeName, child.privilegeGroup)) {
                          return null;
                        }
                      }
                      return (
                        <MenuLink
                          key={child.label}
                          text={child.label}
                          activeMenuPaths={child.activeMenuPath}
                          link={child.link}
                        />
                      );
                    })}
                  </div>
                ) : null}
              </MenuLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
