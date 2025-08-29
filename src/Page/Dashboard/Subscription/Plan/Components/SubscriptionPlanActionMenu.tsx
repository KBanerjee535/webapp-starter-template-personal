import { Button, Menu } from '@mantine/core';
import { useAppSelector } from 'Lib/Store/hooks';
import { RootState } from 'Lib/Store/Store';
import { GoKebabHorizontal } from 'react-icons/go';
import { MdDelete, MdOutlineModeEdit } from 'react-icons/md';
import { HiInformationCircle } from 'react-icons/hi';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';
import { useNavigate } from 'react-router-dom';
import { subscriptionPlanInfoManagementRoute } from '../../PlanInformation/subscription-plan-info-management-routes';

export default function SubscriptionPlanActionMenu({
  editCallback,
  deleteCallback,
  id,
}: {
  editCallback: () => void;
  deleteCallback: () => void;
  id?: string;
}) {
  const navigate = useNavigate();
  const { fromStash } = useAppSelector((state: RootState) => state.subscription.subscriptionPlanFilter);

  return (
    <div>
      {fromStash ? (
        findPermission(PrivilegeName.Delete, PrivilegeGroup.Subscription) && (
          <Button
            onClick={deleteCallback}
            className=' border-none bg-transparent hover:bg-transparent text-red-500 hover:text-red-600'>
            <MdDelete size={20} />
          </Button>
        )
      ) : (
        <Menu>
          <Menu.Target>
            <Button
              onClick={(e) => e.stopPropagation()}
              className='bg-transparent hover:bg-transparent text-zinc-600 hover:text-zinc-800 w-full h-full'>
              <GoKebabHorizontal />
            </Button>
          </Menu.Target>
          <Menu.Dropdown>
            {findPermission(PrivilegeName.Update, PrivilegeGroup.Subscription) && (
              <Menu.Item onClick={editCallback}>
                <div className='flex items-center gap-2 cursor-pointer font-semibold text-green-600'>
                  <MdOutlineModeEdit />
                  <span>Edit</span>
                </div>
              </Menu.Item>
            )}

            {findPermission(PrivilegeName.Delete, PrivilegeGroup.Subscription) && (
              <Menu.Item onClick={deleteCallback}>
                <div className='flex items-center gap-2 cursor-pointer font-semibold text-red-600'>
                  <MdDelete />
                  <span>Delete</span>
                </div>
              </Menu.Item>
            )}

            {findPermission(PrivilegeName.Read, PrivilegeGroup.Subscription) && (
              <Menu.Item
                onClick={() => {
                  navigate(subscriptionPlanInfoManagementRoute.subscriptionPlanInfoList.fullPath(id));
                }}>
                <div className='flex items-center gap-2 cursor-pointer font-semibold text-gray-800'>
                  <HiInformationCircle />
                  <span>Plan Information</span>
                </div>
              </Menu.Item>
            )}
          </Menu.Dropdown>
        </Menu>
      )}
    </div>
  );
}
