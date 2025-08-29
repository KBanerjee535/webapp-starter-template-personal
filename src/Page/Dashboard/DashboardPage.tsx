import React, { Suspense, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useDisclosure } from '@mantine/hooks';
import {
  Skeleton,
  AppShell,
  Burger,
  Group,
  ScrollArea,
  Avatar,
  Menu,
  Text,
  ActionIcon,
  useMantineColorScheme,
  useComputedColorScheme,
  NavLink,
  Modal,
  Button,
  Autocomplete,
  Kbd,
} from '@mantine/core';
import { useHotkeys } from '@mantine/hooks';
import { spotlight, Spotlight, SpotlightActionData, SpotlightActionGroupData } from '@mantine/spotlight';
import { FcCancel } from 'react-icons/fc';
import { IoSearch } from 'react-icons/io5';
import SidebarComponent from './Components/Sidebar/SidebarComponent';
import './_dashboardPage.scoped.scss';
import { IoIosSettings } from 'react-icons/io';
import { FiSun } from 'react-icons/fi';
import { FiMoon } from 'react-icons/fi';
import routes from 'Lib/Routes/Routes';
import { IoIosLogOut } from 'react-icons/io';
import { useMutation } from '@apollo/client';
import { CANCEL_SUSBCRIPTION } from 'graphql/subscription/cancel-subscription.mutation';
import { errorHandler } from 'Lib/errorHandler';
import { appStore } from 'Lib/appStore';
import { successMessageToast } from 'Lib/toastMessages';
import useRoutesPaths from 'Lib/Routes/UserRoutesPaths';
import { getCurentUserLogin } from 'Page/Auth/Login/currentUserHelper';
import { SubscriptionPlanType } from 'gql/graphql';
function DashboardLoadingUi() {
  return (
    <div className='flex justify-start items-start flex-col w-full h-full bg-gray-100 p-6 rounded-lg shadow-lg '>
      <Skeleton
        variant='rectangular'
        height={50}
        width='20%'
        className='mb-6'
      />
      <Skeleton
        variant='rectangular'
        height={30}
        width='80%'
        className='mb-6'
      />
      <div className='w-full space-y-2 '>
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton
            key={index}
            variant='rectangular'
            height={50}
            width='100%'
            className='rounded-md'
          />
        ))}
      </div>
    </div>
  );
}

const actions: (SpotlightActionGroupData | SpotlightActionData)[] = [
  {
    group: 'Pages',
    actions: [
      { id: 'home', label: 'Home page', description: 'Where we present the product' },
      { id: 'careers', label: 'Careers page', description: 'Where we list open positions' },
      { id: 'about-us', label: 'About us page', description: 'Where we tell what we do' },
    ],
  },

  {
    group: 'Apps',
    actions: [
      { id: 'svg-compressor', label: 'SVG compressor', description: 'Compress SVG images' },
      { id: 'base64', label: 'Base 64 converter', description: 'Convert data to base 64 format' },
      { id: 'fake-data', label: 'Fake data generator', description: 'Lorem ipsum generator' },
    ],
  },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', { getInitialValueInEffect: true });

  useHotkeys([['ctrl+K', () => spotlight.open()]]);

  const [opened, { toggle }] = useDisclosure();
  const [cancelModalSubscription, { open: cancelModalSubscriptionOpen, close: cancelModalSubscriptionClose }] =
    useDisclosure(false);
  const [currentPlanName, setCurrentPlanName] = useState<string | null>(
    appStore.get().currentUser?.activeSubscription ? (appStore.get().currentUser?.activeSubscription?.planName as string) : null,
  );

  const [cancelSubscriptionPlan, { loading: cancelPlanLoading }] = useMutation(CANCEL_SUSBCRIPTION, {
    onError: (error) => errorHandler({ showToast: true, error }),
    onCompleted: async () => {
      const data = await getCurentUserLogin();
      setCurrentPlanName(data?.currentUser.activeSubscription ? data?.currentUser.activeSubscription?.planName : null);
      successMessageToast('Subscription canceled successfully');
      cancelModalSubscriptionClose();
    },
  });

  return (
    <AppShell
      layout='alt'
      header={{ height: 80 }}
      footer={{ height: 60 }}
      navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding='md'>
      <AppShell.Header>
        <Spotlight
          actions={actions}
          nothingFound='Nothing found...'
          highlightQuery
          searchProps={{
            placeholder: 'Search...',
          }}
        />
        <div className={`flex justify-between items-center px-4 height-full w-full  py-4`}>
          <Group>
            <Burger
              opened={opened}
              onClick={toggle}
              size='sm'
              hiddenFrom='sm'
            />
          </Group>

          <Group>
            <Autocomplete
              placeholder='Search'
              onClick={spotlight.open}
              leftSection={<IoSearch size={16} />}
              rightSection={
                <>
                  <Kbd>⌘</Kbd> + <Kbd>K</Kbd>
                </>
              }
              data={[]}
              visibleFrom='xs'
              rightSectionWidth={60}
            />
            <Menu
              shadow='md'
              trigger='hover'
              width={200}>
              <Menu.Target>
                <Avatar
                  src='avatar.png'
                  alt="it's me"
                />
              </Menu.Target>

              <Menu.Dropdown>
                <Menu.Label>Application</Menu.Label>
                <Menu.Item leftSection={<IoIosSettings size={14} />}>Settings</Menu.Item>

                {appStore.get().currentUser?.activeSubscription &&
                  appStore.get().currentUser?.activeSubscription?.planType !== SubscriptionPlanType.Trail && (
                    <Menu.Item
                      onClick={() => cancelModalSubscriptionOpen()}
                      leftSection={<FcCancel size={14} />}>
                      Cancel Subscription
                    </Menu.Item>
                  )}

                <Menu.Item
                  leftSection={<IoSearch size={14} />}
                  rightSection={
                    <Text
                      size='xs'
                      c='dimmed'>
                      ⌘K
                    </Text>
                  }>
                  Search
                </Menu.Item>

                <Menu.Divider />

                <Menu.Label>Danger zone</Menu.Label>
              </Menu.Dropdown>
            </Menu>

            <Button onClick={() => navigate(useRoutesPaths.subscriptionPlan.path)}>
              {currentPlanName ? currentPlanName : 'Purchase Plans'}
            </Button>

            <ActionIcon
              onClick={() => setColorScheme(computedColorScheme === 'light' ? 'dark' : 'light')}
              variant='default'
              size='xl'
              aria-label='Toggle color scheme'>
              {computedColorScheme === 'light' ? <FiSun size={20} /> : <FiMoon size={20} />}
            </ActionIcon>
          </Group>
        </div>
      </AppShell.Header>

      <AppShell.Navbar>
        <AppShell.Section
          grow
          component={ScrollArea}>
          <SidebarComponent
            opened={opened}
            toggle={toggle}
          />
        </AppShell.Section>
        <AppShell.Section className='px-4 py-2 border-t-1 border-cyan-200'>
          <NavLink
            href={routes.logout.path}
            label='Logout'
            rightSection={<IoIosLogOut size={16} />}
          />
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main>
        <Suspense fallback={<DashboardLoadingUi />}>
          <Outlet />
        </Suspense>
      </AppShell.Main>

      <Modal
        opened={cancelModalSubscription}
        onClose={cancelModalSubscriptionClose}
        title='Cancel Subscripiton'>
        <p className='text-zinc-500 m-0 text-sm'>Are you sure you want to cancel your subscription?</p>
        {cancelPlanLoading && <div>Cancelling...</div>}
        <div className='flex gap-6 justify-center items-center mt-4 '>
          <Button
            fullWidth
            variant='outline'
            onClick={cancelModalSubscriptionClose}>
            close
          </Button>
          <Button
            fullWidth
            variant='filled'
            onClick={(e) => {
              e.stopPropagation();
              cancelSubscriptionPlan({ variables: { planId: appStore.get().currentUser?.activeSubscription?.planId as string } });
            }}>
            Yes Cancel
          </Button>
        </div>
      </Modal>
    </AppShell>
  );
}
