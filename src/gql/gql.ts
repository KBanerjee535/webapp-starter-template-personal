/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query GetSettings {\n    getSettings {\n      emailMethod\n      settings {\n        appType\n        appTypeGroup {\n          group\n          settings {\n            id\n            key\n            value\n            description\n            group\n            configDataType\n            appType\n            isSecret\n            emailMethod\n          }\n        }\n      }\n    }\n  }\n": typeof types.GetSettingsDocument,
    "\n  mutation UpdateSettings($updateSettingsInput: UpdateSettingsInput!) {\n    updateSettings(updateSettingsInput: $updateSettingsInput) {\n      success\n      message\n    }\n  }\n": typeof types.UpdateSettingsDocument,
    "\n  query CurrentUser {\n    currentUser {\n      email\n      name\n      id\n      profileImage\n      userType\n      sessionCount\n      workspace {\n        id\n        name\n      }\n      activeSubscription {\n        id\n        startDate\n        endDate\n        createdAt\n        planName\n        planId\n        planType\n      }\n    }\n  }\n": typeof types.CurrentUserDocument,
    "\n  query Login($loginInput: LoginInput!) {\n    login(loginInput: $loginInput) {\n      id\n      token\n      refreshToken\n    }\n  }\n": typeof types.LoginDocument,
    "\n  mutation RequestPasswordReset($passwordReset: PasswordResetRequestInput!) {\n    requestPasswordReset(passwordReset: $passwordReset) {\n      message\n    }\n  }\n": typeof types.RequestPasswordResetDocument,
    "\n  mutation RefreshAccessToken(\n    $refreshAccessTokenInput: RefreshAccessTokenInput!\n  ) {\n    refreshAccessToken(refreshAccessTokenInput: $refreshAccessTokenInput) {\n      token\n      refreshToken\n    }\n  }\n": typeof types.RefreshAccessTokenDocument,
    "\n  mutation ResetPassword($resetPassword: PasswordResetInput!) {\n    resetPassword(resetPassword: $resetPassword) {\n      message\n    }\n  }\n": typeof types.ResetPasswordDocument,
    "\n  mutation Signup($signupInput: SignupInput!) {\n    signup(signupInput: $signupInput) {\n      id\n    }\n  }\n": typeof types.SignupDocument,
    "\n  mutation VerifyEmail($verifyEmailInput: VerifyEmailInput!) {\n    verifyEmail(verifyEmailInput: $verifyEmailInput) {\n      token\n      refreshToken\n    }\n  }\n": typeof types.VerifyEmailDocument,
    "\n  mutation CreateFolder($createFolderInput: CreateFolderInput) {\n    createFolder(createFolderInput: $createFolderInput) {\n      id\n      name\n      parentId\n    }\n  }\n": typeof types.CreateFolderDocument,
    "\n  mutation DeleteFolder($folderDeleteInput: DeleteFolderInput!) {\n    deleteFolder(folderDeleteInput: $folderDeleteInput)\n  }\n": typeof types.DeleteFolderDocument,
    "\n  query GetFolder($getFolderInput: GetFolderInput!) {\n    getFolder(getFolderInput: $getFolderInput) {\n      name\n      id\n      parentId\n      createdAt\n      updatedAt\n      deletedAt\n    }\n  }\n": typeof types.GetFolderDocument,
    "\n  query ListFolder($listFolderInput: ListFolderInput) {\n    listFolder(listFolderInput: $listFolderInput) {\n      folders {\n        name\n        id\n        parentId\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": typeof types.ListFolderDocument,
    "\n  mutation UpdateFolder($updateFolderInput: UpdateFolderInput!) {\n    updateFolder(updateFolderInput: $updateFolderInput)\n  }\n": typeof types.UpdateFolderDocument,
    "\n  mutation DeleteFile($fileDeleteInput: FileDeleteInput) {\n    deleteFile(fileDeleteInput: $fileDeleteInput)\n  }\n": typeof types.DeleteFileDocument,
    "\n  query GetFile($getFileInput: GetFileInput) {\n    getFile(getFileInput: $getFileInput) {\n      id\n      name\n      description\n      size\n      mimeType\n      url\n      folderId\n      authorId\n      createdAt\n      updatedAt\n      deletedAt\n      workspaceId\n      resizeImages {\n        id\n        name\n        description\n        size\n        mimeType\n        url\n        folderId\n        authorId\n        createdAt\n        updatedAt\n        deletedAt\n        workspaceId\n      }\n    }\n  }\n": typeof types.GetFileDocument,
    "\n  query ListMedia($listMediaInput: ListMediaInput) {\n    listMedia(listMediaInput: $listMediaInput) {\n      file {\n        id\n        name\n        description\n        size\n        mimeType\n        url\n        folderId\n        authorId\n        createdAt\n        updatedAt\n        deletedAt\n        workspaceId\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": typeof types.ListMediaDocument,
    "\n  mutation ResizeFile($resizeFileInput: ResizeFileInput) {\n    resizeFile(resizeFileInput: $resizeFileInput)\n  }\n": typeof types.ResizeFileDocument,
    "\n  mutation CreatePost($createPostInput: CreatePostInput!) {\n    createPost(createPostInput: $createPostInput) {\n      id\n    }\n  }\n": typeof types.CreatePostDocument,
    "\n  mutation DeletePost($postDeleteInput: PostDeleteInput) {\n    deletePost(postDeleteInput: $postDeleteInput)\n  }\n": typeof types.DeletePostDocument,
    "\n  query GetPostList($getPostListInput: GetPostListInput) {\n    getPostList(getPostListInput: $getPostListInput) {\n      posts {\n        title\n        content\n        id\n        published\n        author {\n          id\n          name\n        }\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": typeof types.GetPostListDocument,
    "\n  query GetPost($getPostInput: GetPostInput!) {\n    getPost(getPostInput: $getPostInput) {\n      id\n      title\n      content\n      published\n      authorId\n      createdAt\n      updatedAt\n      deletedAt\n    }\n  }\n": typeof types.GetPostDocument,
    "\n  mutation Restore($postRestoreInput: PostRestoreInput) {\n    restore(postRestoreInput: $postRestoreInput)\n  }\n": typeof types.RestoreDocument,
    "\n  mutation UpdatePost($postId: String!, $updatePostInput: UpdatePostInput!) {\n    updatePost(postId: $postId, updatePostInput: $updatePostInput) {\n      id\n    }\n  }\n": typeof types.UpdatePostDocument,
    "\n  mutation CreateRole($roleCreateInput: RoleCreateInput!) {\n    createRole(roleCreateInput: $roleCreateInput) {\n      id\n    }\n  }\n": typeof types.CreateRoleDocument,
    "\n  mutation AssignRole($assignRoleInput: AssignRoleInput!) {\n    assignRole(assignRoleInput: $assignRoleInput) {\n      success\n    }\n  }\n": typeof types.AssignRoleDocument,
    "\n  mutation GetAssignUsers($assignRoleUserInput: AssignRoleUserInput!) {\n    getAssignUsers(assignRoleUserInput: $assignRoleUserInput) {\n      users {\n        id\n        name\n        email\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": typeof types.GetAssignUsersDocument,
    "\nquery GetRole($roleGetInput: RoleGetInput!) {\n  getRole(roleGetInput: $roleGetInput) {\n    id\n    title\n    description\n    type\n    createdAt\n    updatedAt\n    deletedAt\n    privilege {\n      name\n      group\n      id\n      type\n    }\n  }\n}\n": typeof types.GetRoleDocument,
    "\n  query Role {\n    listBasePrivilege {\n      privilege {\n        name\n        group\n        id\n        type\n        createdAt\n        updatedAt\n        deletedAt\n      }\n    }\n  }\n": typeof types.RoleDocument,
    "\n  mutation DeleteRole($roleDeleteInput: RoleDeleteInput) {\n    deleteRole(roleDeleteInput: $roleDeleteInput)\n  }\n": typeof types.DeleteRoleDocument,
    "\n  query RoleList($roleListInput: RoleListInput) {\n    roleList(roleListInput: $roleListInput) {\n      role {\n        title\n        type\n        id\n        description\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": typeof types.RoleListDocument,
    "\n  mutation UnAssignRole($unAssignRoleInput: UnAssignRoleInput!) {\n    unAssignRole(unAssignRoleInput: $unAssignRoleInput) {\n      success\n    }\n  }\n": typeof types.UnAssignRoleDocument,
    "\n  mutation UpdateRole($roleUpdateInput: RoleUpdateInput!) {\n    updateRole(roleUpdateInput: $roleUpdateInput) {\n      id\n    }\n  }\n": typeof types.UpdateRoleDocument,
    "\n  mutation CancelSubscription($planId: String!) {\n    cancelSubscription(planId: $planId) {\n      success\n      message\n    }\n  }\n": typeof types.CancelSubscriptionDocument,
    "\n  mutation CreateFeedback($createFeedbackInput: CreateFeedbackInput!) {\n    createFeedback(createFeedbackInput: $createFeedbackInput) {\n      id\n      message\n    }\n  }\n": typeof types.CreateFeedbackDocument,
    "\n  mutation CreateSubscriptionPlan($input: CreateSubscriptionPlanInput!) {\n    createSubscriptionPlan(input: $input) {\n      id\n      message\n    }\n  }\n": typeof types.CreateSubscriptionPlanDocument,
    "\n  mutation DeletePlan($deletePlanInput: DeletePlanInput!) {\n    deletePlan(deletePlanInput: $deletePlanInput) {\n      success\n      message\n    }\n  }\n": typeof types.DeletePlanDocument,
    "\n  query PaymentInfo($planId: String!) {\n    paymentInfo(planId: $planId) {\n      planId\n      planName\n      duration\n      currentSubscriptionRemainingAmount\n      newSubscriptionAmount\n      totalAmountToPay\n      currency\n      nextInstallmentDate\n      extendedDays\n      currentActivePlanId\n    }\n  }\n": typeof types.PaymentInfoDocument,
    "\n  mutation CreatePlanInfo($input: CreatePlanInfoInput!) {\n    createPlanInfo(input: $input) {\n      id\n      message\n    }\n  }\n": typeof types.CreatePlanInfoDocument,
    "\n  mutation DeletePlanInfo($deletePlanInfoInput: DeletePlanInfoInput!) {\n    deletePlanInfo(deletePlanInfoInput: $deletePlanInfoInput) {\n      success\n      message\n    }\n  }\n": typeof types.DeletePlanInfoDocument,
    "\n  query ListPlanInfo($listPlanInfoInput: ListPlanInfoInput!) {\n    listPlanInfo(listPlanInfoInput: $listPlanInfoInput) {\n      planInfoList {\n        id\n        title\n        description\n        feature\n        order\n        enabled\n        planId\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": typeof types.ListPlanInfoDocument,
    "\n  mutation UpdatePlanInfo($input: UpdatePlanInfoInput!) {\n    updatePlanInfo(input: $input) {\n      id\n      message\n    }\n  }\n": typeof types.UpdatePlanInfoDocument,
    "\n  mutation PurchaseSubscriptionPlan($purchasePlanInput: PurchasePlanInput!) {\n    purchaseSubscriptionPlan(purchasePlanInput: $purchasePlanInput) {\n      transactionId\n      amount\n      currency\n      prefill {\n        name\n        contact\n      }\n      message\n    }\n  }\n": typeof types.PurchaseSubscriptionPlanDocument,
    "\n  query ListSubscriptionPlan($listSubscriptionPlanInput: ListSubscriptionPlanInput!) {\n    listSubscriptionPlan(listSubscriptionPlanInput: $listSubscriptionPlanInput) {\n      subscriptionPlans {\n        id\n        name\n        description\n        price\n        currency\n        durationDays\n        isActive\n        createdAt\n        updatedAt\n        deletedAt\n        isActivatedForUser\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": typeof types.ListSubscriptionPlanDocument,
    "\n  mutation UpdateSubscriptionPlan($input: UpdateSubscriptionPlanInput!) {\n    updateSubscriptionPlan(input: $input) {\n      id\n      message\n    }\n  }\n": typeof types.UpdateSubscriptionPlanDocument,
    "\n  query GetUserPermission {\n    getUserPermission {\n      privilege {\n        group\n        id\n        type\n        name\n      }\n      roles {\n        id\n        title\n      }\n    }\n  }\n": typeof types.GetUserPermissionDocument,
    "\n  query GetUsers($getUsersInput: GetUsersInput) {\n    getUsers(getUsersInput: $getUsersInput) {\n      email\n      name\n      id\n    }\n  }\n": typeof types.GetUsersDocument,
    "\n  mutation GetUsersForAssign($assignRoleUserInput: GetUserForAssignInput!) {\n    getUsersForAssign(assignRoleUserInput: $assignRoleUserInput) {\n      users {\n        id\n        name\n        email\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": typeof types.GetUsersForAssignDocument,
    "\n  mutation UpdateProfile($updateProfileInput: UpdateProfileInput) {\n    updateProfile(updateProfileInput: $updateProfileInput) {\n      success\n    }\n  }\n": typeof types.UpdateProfileDocument,
    "\n  mutation CreateWorkspace($createWorkspaceInput: CreateWorkspaceInput!) {\n    createWorkspace(createWorkspaceInput: $createWorkspaceInput) {\n      id\n    }\n  }\n": typeof types.CreateWorkspaceDocument,
    "\n  mutation DeleteWorkSpace($deleteWorkspaceInput: WorkspaceDeleteInput) {\n    deleteWorkSpace(deleteWorkspaceInput: $deleteWorkspaceInput)\n  }\n": typeof types.DeleteWorkSpaceDocument,
    "\n  mutation SendInvitation($sendInvitationInput: SendInvitationInput!) {\n    sendInvitation(sendInvitationInput: $sendInvitationInput) {\n      success\n    }\n  }\n": typeof types.SendInvitationDocument,
    "\n  mutation AcceptInvitation($acceptInvitationInput: AcceptInvitationInput!) {\n    acceptInvitation(acceptInvitationInput: $acceptInvitationInput)\n  }\n": typeof types.AcceptInvitationDocument,
    "\n  query ListWorkSpace($listWorkspaceInput: ListWorkSpaceInput) {\n    listWorkSpace(listWorkspaceInput: $listWorkspaceInput) {\n      workspace {\n        name\n        id\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": typeof types.ListWorkSpaceDocument,
    "\n  mutation DeleteMembership($membershipDeleteInput: MembershipDeleteInput) {\n    deleteMembership(membershipDeleteInput: $membershipDeleteInput)\n  }\n": typeof types.DeleteMembershipDocument,
    "\n  query ListMemberships($listMembershipsInput: ListMembershipInput!) {\n    listMemberships(listMembershipsInput: $listMembershipsInput) {\n      memberships {\n        id\n        workspaceId\n        isOwner\n        isAccepted\n        user {\n          id\n          name\n          email\n        }\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": typeof types.ListMembershipsDocument,
    "\n  mutation RestoreMembership($membershipDeleteInput: MemberShipRestoreInput) {\n    restoreMembership(membershipDeleteInput: $membershipDeleteInput)\n  }\n": typeof types.RestoreMembershipDocument,
    "\n  mutation Mutation($restoreWorkspaceInput: WorkspaceRestoreInput) {\n    restoreWorkSpace(restoreWorkspaceInput: $restoreWorkspaceInput)\n  }\n": typeof types.MutationDocument,
    "\n  mutation UpdateWorkspace($updateWorkspaceInput: UpdateWorkspaceInput!) {\n    updateWorkspace(updateWorkspaceInput: $updateWorkspaceInput) {\n      id\n    }\n  }\n": typeof types.UpdateWorkspaceDocument,
};
const documents: Documents = {
    "\n  query GetSettings {\n    getSettings {\n      emailMethod\n      settings {\n        appType\n        appTypeGroup {\n          group\n          settings {\n            id\n            key\n            value\n            description\n            group\n            configDataType\n            appType\n            isSecret\n            emailMethod\n          }\n        }\n      }\n    }\n  }\n": types.GetSettingsDocument,
    "\n  mutation UpdateSettings($updateSettingsInput: UpdateSettingsInput!) {\n    updateSettings(updateSettingsInput: $updateSettingsInput) {\n      success\n      message\n    }\n  }\n": types.UpdateSettingsDocument,
    "\n  query CurrentUser {\n    currentUser {\n      email\n      name\n      id\n      profileImage\n      userType\n      sessionCount\n      workspace {\n        id\n        name\n      }\n      activeSubscription {\n        id\n        startDate\n        endDate\n        createdAt\n        planName\n        planId\n        planType\n      }\n    }\n  }\n": types.CurrentUserDocument,
    "\n  query Login($loginInput: LoginInput!) {\n    login(loginInput: $loginInput) {\n      id\n      token\n      refreshToken\n    }\n  }\n": types.LoginDocument,
    "\n  mutation RequestPasswordReset($passwordReset: PasswordResetRequestInput!) {\n    requestPasswordReset(passwordReset: $passwordReset) {\n      message\n    }\n  }\n": types.RequestPasswordResetDocument,
    "\n  mutation RefreshAccessToken(\n    $refreshAccessTokenInput: RefreshAccessTokenInput!\n  ) {\n    refreshAccessToken(refreshAccessTokenInput: $refreshAccessTokenInput) {\n      token\n      refreshToken\n    }\n  }\n": types.RefreshAccessTokenDocument,
    "\n  mutation ResetPassword($resetPassword: PasswordResetInput!) {\n    resetPassword(resetPassword: $resetPassword) {\n      message\n    }\n  }\n": types.ResetPasswordDocument,
    "\n  mutation Signup($signupInput: SignupInput!) {\n    signup(signupInput: $signupInput) {\n      id\n    }\n  }\n": types.SignupDocument,
    "\n  mutation VerifyEmail($verifyEmailInput: VerifyEmailInput!) {\n    verifyEmail(verifyEmailInput: $verifyEmailInput) {\n      token\n      refreshToken\n    }\n  }\n": types.VerifyEmailDocument,
    "\n  mutation CreateFolder($createFolderInput: CreateFolderInput) {\n    createFolder(createFolderInput: $createFolderInput) {\n      id\n      name\n      parentId\n    }\n  }\n": types.CreateFolderDocument,
    "\n  mutation DeleteFolder($folderDeleteInput: DeleteFolderInput!) {\n    deleteFolder(folderDeleteInput: $folderDeleteInput)\n  }\n": types.DeleteFolderDocument,
    "\n  query GetFolder($getFolderInput: GetFolderInput!) {\n    getFolder(getFolderInput: $getFolderInput) {\n      name\n      id\n      parentId\n      createdAt\n      updatedAt\n      deletedAt\n    }\n  }\n": types.GetFolderDocument,
    "\n  query ListFolder($listFolderInput: ListFolderInput) {\n    listFolder(listFolderInput: $listFolderInput) {\n      folders {\n        name\n        id\n        parentId\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": types.ListFolderDocument,
    "\n  mutation UpdateFolder($updateFolderInput: UpdateFolderInput!) {\n    updateFolder(updateFolderInput: $updateFolderInput)\n  }\n": types.UpdateFolderDocument,
    "\n  mutation DeleteFile($fileDeleteInput: FileDeleteInput) {\n    deleteFile(fileDeleteInput: $fileDeleteInput)\n  }\n": types.DeleteFileDocument,
    "\n  query GetFile($getFileInput: GetFileInput) {\n    getFile(getFileInput: $getFileInput) {\n      id\n      name\n      description\n      size\n      mimeType\n      url\n      folderId\n      authorId\n      createdAt\n      updatedAt\n      deletedAt\n      workspaceId\n      resizeImages {\n        id\n        name\n        description\n        size\n        mimeType\n        url\n        folderId\n        authorId\n        createdAt\n        updatedAt\n        deletedAt\n        workspaceId\n      }\n    }\n  }\n": types.GetFileDocument,
    "\n  query ListMedia($listMediaInput: ListMediaInput) {\n    listMedia(listMediaInput: $listMediaInput) {\n      file {\n        id\n        name\n        description\n        size\n        mimeType\n        url\n        folderId\n        authorId\n        createdAt\n        updatedAt\n        deletedAt\n        workspaceId\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": types.ListMediaDocument,
    "\n  mutation ResizeFile($resizeFileInput: ResizeFileInput) {\n    resizeFile(resizeFileInput: $resizeFileInput)\n  }\n": types.ResizeFileDocument,
    "\n  mutation CreatePost($createPostInput: CreatePostInput!) {\n    createPost(createPostInput: $createPostInput) {\n      id\n    }\n  }\n": types.CreatePostDocument,
    "\n  mutation DeletePost($postDeleteInput: PostDeleteInput) {\n    deletePost(postDeleteInput: $postDeleteInput)\n  }\n": types.DeletePostDocument,
    "\n  query GetPostList($getPostListInput: GetPostListInput) {\n    getPostList(getPostListInput: $getPostListInput) {\n      posts {\n        title\n        content\n        id\n        published\n        author {\n          id\n          name\n        }\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": types.GetPostListDocument,
    "\n  query GetPost($getPostInput: GetPostInput!) {\n    getPost(getPostInput: $getPostInput) {\n      id\n      title\n      content\n      published\n      authorId\n      createdAt\n      updatedAt\n      deletedAt\n    }\n  }\n": types.GetPostDocument,
    "\n  mutation Restore($postRestoreInput: PostRestoreInput) {\n    restore(postRestoreInput: $postRestoreInput)\n  }\n": types.RestoreDocument,
    "\n  mutation UpdatePost($postId: String!, $updatePostInput: UpdatePostInput!) {\n    updatePost(postId: $postId, updatePostInput: $updatePostInput) {\n      id\n    }\n  }\n": types.UpdatePostDocument,
    "\n  mutation CreateRole($roleCreateInput: RoleCreateInput!) {\n    createRole(roleCreateInput: $roleCreateInput) {\n      id\n    }\n  }\n": types.CreateRoleDocument,
    "\n  mutation AssignRole($assignRoleInput: AssignRoleInput!) {\n    assignRole(assignRoleInput: $assignRoleInput) {\n      success\n    }\n  }\n": types.AssignRoleDocument,
    "\n  mutation GetAssignUsers($assignRoleUserInput: AssignRoleUserInput!) {\n    getAssignUsers(assignRoleUserInput: $assignRoleUserInput) {\n      users {\n        id\n        name\n        email\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": types.GetAssignUsersDocument,
    "\nquery GetRole($roleGetInput: RoleGetInput!) {\n  getRole(roleGetInput: $roleGetInput) {\n    id\n    title\n    description\n    type\n    createdAt\n    updatedAt\n    deletedAt\n    privilege {\n      name\n      group\n      id\n      type\n    }\n  }\n}\n": types.GetRoleDocument,
    "\n  query Role {\n    listBasePrivilege {\n      privilege {\n        name\n        group\n        id\n        type\n        createdAt\n        updatedAt\n        deletedAt\n      }\n    }\n  }\n": types.RoleDocument,
    "\n  mutation DeleteRole($roleDeleteInput: RoleDeleteInput) {\n    deleteRole(roleDeleteInput: $roleDeleteInput)\n  }\n": types.DeleteRoleDocument,
    "\n  query RoleList($roleListInput: RoleListInput) {\n    roleList(roleListInput: $roleListInput) {\n      role {\n        title\n        type\n        id\n        description\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": types.RoleListDocument,
    "\n  mutation UnAssignRole($unAssignRoleInput: UnAssignRoleInput!) {\n    unAssignRole(unAssignRoleInput: $unAssignRoleInput) {\n      success\n    }\n  }\n": types.UnAssignRoleDocument,
    "\n  mutation UpdateRole($roleUpdateInput: RoleUpdateInput!) {\n    updateRole(roleUpdateInput: $roleUpdateInput) {\n      id\n    }\n  }\n": types.UpdateRoleDocument,
    "\n  mutation CancelSubscription($planId: String!) {\n    cancelSubscription(planId: $planId) {\n      success\n      message\n    }\n  }\n": types.CancelSubscriptionDocument,
    "\n  mutation CreateFeedback($createFeedbackInput: CreateFeedbackInput!) {\n    createFeedback(createFeedbackInput: $createFeedbackInput) {\n      id\n      message\n    }\n  }\n": types.CreateFeedbackDocument,
    "\n  mutation CreateSubscriptionPlan($input: CreateSubscriptionPlanInput!) {\n    createSubscriptionPlan(input: $input) {\n      id\n      message\n    }\n  }\n": types.CreateSubscriptionPlanDocument,
    "\n  mutation DeletePlan($deletePlanInput: DeletePlanInput!) {\n    deletePlan(deletePlanInput: $deletePlanInput) {\n      success\n      message\n    }\n  }\n": types.DeletePlanDocument,
    "\n  query PaymentInfo($planId: String!) {\n    paymentInfo(planId: $planId) {\n      planId\n      planName\n      duration\n      currentSubscriptionRemainingAmount\n      newSubscriptionAmount\n      totalAmountToPay\n      currency\n      nextInstallmentDate\n      extendedDays\n      currentActivePlanId\n    }\n  }\n": types.PaymentInfoDocument,
    "\n  mutation CreatePlanInfo($input: CreatePlanInfoInput!) {\n    createPlanInfo(input: $input) {\n      id\n      message\n    }\n  }\n": types.CreatePlanInfoDocument,
    "\n  mutation DeletePlanInfo($deletePlanInfoInput: DeletePlanInfoInput!) {\n    deletePlanInfo(deletePlanInfoInput: $deletePlanInfoInput) {\n      success\n      message\n    }\n  }\n": types.DeletePlanInfoDocument,
    "\n  query ListPlanInfo($listPlanInfoInput: ListPlanInfoInput!) {\n    listPlanInfo(listPlanInfoInput: $listPlanInfoInput) {\n      planInfoList {\n        id\n        title\n        description\n        feature\n        order\n        enabled\n        planId\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": types.ListPlanInfoDocument,
    "\n  mutation UpdatePlanInfo($input: UpdatePlanInfoInput!) {\n    updatePlanInfo(input: $input) {\n      id\n      message\n    }\n  }\n": types.UpdatePlanInfoDocument,
    "\n  mutation PurchaseSubscriptionPlan($purchasePlanInput: PurchasePlanInput!) {\n    purchaseSubscriptionPlan(purchasePlanInput: $purchasePlanInput) {\n      transactionId\n      amount\n      currency\n      prefill {\n        name\n        contact\n      }\n      message\n    }\n  }\n": types.PurchaseSubscriptionPlanDocument,
    "\n  query ListSubscriptionPlan($listSubscriptionPlanInput: ListSubscriptionPlanInput!) {\n    listSubscriptionPlan(listSubscriptionPlanInput: $listSubscriptionPlanInput) {\n      subscriptionPlans {\n        id\n        name\n        description\n        price\n        currency\n        durationDays\n        isActive\n        createdAt\n        updatedAt\n        deletedAt\n        isActivatedForUser\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": types.ListSubscriptionPlanDocument,
    "\n  mutation UpdateSubscriptionPlan($input: UpdateSubscriptionPlanInput!) {\n    updateSubscriptionPlan(input: $input) {\n      id\n      message\n    }\n  }\n": types.UpdateSubscriptionPlanDocument,
    "\n  query GetUserPermission {\n    getUserPermission {\n      privilege {\n        group\n        id\n        type\n        name\n      }\n      roles {\n        id\n        title\n      }\n    }\n  }\n": types.GetUserPermissionDocument,
    "\n  query GetUsers($getUsersInput: GetUsersInput) {\n    getUsers(getUsersInput: $getUsersInput) {\n      email\n      name\n      id\n    }\n  }\n": types.GetUsersDocument,
    "\n  mutation GetUsersForAssign($assignRoleUserInput: GetUserForAssignInput!) {\n    getUsersForAssign(assignRoleUserInput: $assignRoleUserInput) {\n      users {\n        id\n        name\n        email\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": types.GetUsersForAssignDocument,
    "\n  mutation UpdateProfile($updateProfileInput: UpdateProfileInput) {\n    updateProfile(updateProfileInput: $updateProfileInput) {\n      success\n    }\n  }\n": types.UpdateProfileDocument,
    "\n  mutation CreateWorkspace($createWorkspaceInput: CreateWorkspaceInput!) {\n    createWorkspace(createWorkspaceInput: $createWorkspaceInput) {\n      id\n    }\n  }\n": types.CreateWorkspaceDocument,
    "\n  mutation DeleteWorkSpace($deleteWorkspaceInput: WorkspaceDeleteInput) {\n    deleteWorkSpace(deleteWorkspaceInput: $deleteWorkspaceInput)\n  }\n": types.DeleteWorkSpaceDocument,
    "\n  mutation SendInvitation($sendInvitationInput: SendInvitationInput!) {\n    sendInvitation(sendInvitationInput: $sendInvitationInput) {\n      success\n    }\n  }\n": types.SendInvitationDocument,
    "\n  mutation AcceptInvitation($acceptInvitationInput: AcceptInvitationInput!) {\n    acceptInvitation(acceptInvitationInput: $acceptInvitationInput)\n  }\n": types.AcceptInvitationDocument,
    "\n  query ListWorkSpace($listWorkspaceInput: ListWorkSpaceInput) {\n    listWorkSpace(listWorkspaceInput: $listWorkspaceInput) {\n      workspace {\n        name\n        id\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": types.ListWorkSpaceDocument,
    "\n  mutation DeleteMembership($membershipDeleteInput: MembershipDeleteInput) {\n    deleteMembership(membershipDeleteInput: $membershipDeleteInput)\n  }\n": types.DeleteMembershipDocument,
    "\n  query ListMemberships($listMembershipsInput: ListMembershipInput!) {\n    listMemberships(listMembershipsInput: $listMembershipsInput) {\n      memberships {\n        id\n        workspaceId\n        isOwner\n        isAccepted\n        user {\n          id\n          name\n          email\n        }\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n": types.ListMembershipsDocument,
    "\n  mutation RestoreMembership($membershipDeleteInput: MemberShipRestoreInput) {\n    restoreMembership(membershipDeleteInput: $membershipDeleteInput)\n  }\n": types.RestoreMembershipDocument,
    "\n  mutation Mutation($restoreWorkspaceInput: WorkspaceRestoreInput) {\n    restoreWorkSpace(restoreWorkspaceInput: $restoreWorkspaceInput)\n  }\n": types.MutationDocument,
    "\n  mutation UpdateWorkspace($updateWorkspaceInput: UpdateWorkspaceInput!) {\n    updateWorkspace(updateWorkspaceInput: $updateWorkspaceInput) {\n      id\n    }\n  }\n": types.UpdateWorkspaceDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetSettings {\n    getSettings {\n      emailMethod\n      settings {\n        appType\n        appTypeGroup {\n          group\n          settings {\n            id\n            key\n            value\n            description\n            group\n            configDataType\n            appType\n            isSecret\n            emailMethod\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetSettings {\n    getSettings {\n      emailMethod\n      settings {\n        appType\n        appTypeGroup {\n          group\n          settings {\n            id\n            key\n            value\n            description\n            group\n            configDataType\n            appType\n            isSecret\n            emailMethod\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateSettings($updateSettingsInput: UpdateSettingsInput!) {\n    updateSettings(updateSettingsInput: $updateSettingsInput) {\n      success\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateSettings($updateSettingsInput: UpdateSettingsInput!) {\n    updateSettings(updateSettingsInput: $updateSettingsInput) {\n      success\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CurrentUser {\n    currentUser {\n      email\n      name\n      id\n      profileImage\n      userType\n      sessionCount\n      workspace {\n        id\n        name\n      }\n      activeSubscription {\n        id\n        startDate\n        endDate\n        createdAt\n        planName\n        planId\n        planType\n      }\n    }\n  }\n"): (typeof documents)["\n  query CurrentUser {\n    currentUser {\n      email\n      name\n      id\n      profileImage\n      userType\n      sessionCount\n      workspace {\n        id\n        name\n      }\n      activeSubscription {\n        id\n        startDate\n        endDate\n        createdAt\n        planName\n        planId\n        planType\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Login($loginInput: LoginInput!) {\n    login(loginInput: $loginInput) {\n      id\n      token\n      refreshToken\n    }\n  }\n"): (typeof documents)["\n  query Login($loginInput: LoginInput!) {\n    login(loginInput: $loginInput) {\n      id\n      token\n      refreshToken\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RequestPasswordReset($passwordReset: PasswordResetRequestInput!) {\n    requestPasswordReset(passwordReset: $passwordReset) {\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation RequestPasswordReset($passwordReset: PasswordResetRequestInput!) {\n    requestPasswordReset(passwordReset: $passwordReset) {\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RefreshAccessToken(\n    $refreshAccessTokenInput: RefreshAccessTokenInput!\n  ) {\n    refreshAccessToken(refreshAccessTokenInput: $refreshAccessTokenInput) {\n      token\n      refreshToken\n    }\n  }\n"): (typeof documents)["\n  mutation RefreshAccessToken(\n    $refreshAccessTokenInput: RefreshAccessTokenInput!\n  ) {\n    refreshAccessToken(refreshAccessTokenInput: $refreshAccessTokenInput) {\n      token\n      refreshToken\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ResetPassword($resetPassword: PasswordResetInput!) {\n    resetPassword(resetPassword: $resetPassword) {\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation ResetPassword($resetPassword: PasswordResetInput!) {\n    resetPassword(resetPassword: $resetPassword) {\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation Signup($signupInput: SignupInput!) {\n    signup(signupInput: $signupInput) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation Signup($signupInput: SignupInput!) {\n    signup(signupInput: $signupInput) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation VerifyEmail($verifyEmailInput: VerifyEmailInput!) {\n    verifyEmail(verifyEmailInput: $verifyEmailInput) {\n      token\n      refreshToken\n    }\n  }\n"): (typeof documents)["\n  mutation VerifyEmail($verifyEmailInput: VerifyEmailInput!) {\n    verifyEmail(verifyEmailInput: $verifyEmailInput) {\n      token\n      refreshToken\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateFolder($createFolderInput: CreateFolderInput) {\n    createFolder(createFolderInput: $createFolderInput) {\n      id\n      name\n      parentId\n    }\n  }\n"): (typeof documents)["\n  mutation CreateFolder($createFolderInput: CreateFolderInput) {\n    createFolder(createFolderInput: $createFolderInput) {\n      id\n      name\n      parentId\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteFolder($folderDeleteInput: DeleteFolderInput!) {\n    deleteFolder(folderDeleteInput: $folderDeleteInput)\n  }\n"): (typeof documents)["\n  mutation DeleteFolder($folderDeleteInput: DeleteFolderInput!) {\n    deleteFolder(folderDeleteInput: $folderDeleteInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetFolder($getFolderInput: GetFolderInput!) {\n    getFolder(getFolderInput: $getFolderInput) {\n      name\n      id\n      parentId\n      createdAt\n      updatedAt\n      deletedAt\n    }\n  }\n"): (typeof documents)["\n  query GetFolder($getFolderInput: GetFolderInput!) {\n    getFolder(getFolderInput: $getFolderInput) {\n      name\n      id\n      parentId\n      createdAt\n      updatedAt\n      deletedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListFolder($listFolderInput: ListFolderInput) {\n    listFolder(listFolderInput: $listFolderInput) {\n      folders {\n        name\n        id\n        parentId\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListFolder($listFolderInput: ListFolderInput) {\n    listFolder(listFolderInput: $listFolderInput) {\n      folders {\n        name\n        id\n        parentId\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateFolder($updateFolderInput: UpdateFolderInput!) {\n    updateFolder(updateFolderInput: $updateFolderInput)\n  }\n"): (typeof documents)["\n  mutation UpdateFolder($updateFolderInput: UpdateFolderInput!) {\n    updateFolder(updateFolderInput: $updateFolderInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteFile($fileDeleteInput: FileDeleteInput) {\n    deleteFile(fileDeleteInput: $fileDeleteInput)\n  }\n"): (typeof documents)["\n  mutation DeleteFile($fileDeleteInput: FileDeleteInput) {\n    deleteFile(fileDeleteInput: $fileDeleteInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetFile($getFileInput: GetFileInput) {\n    getFile(getFileInput: $getFileInput) {\n      id\n      name\n      description\n      size\n      mimeType\n      url\n      folderId\n      authorId\n      createdAt\n      updatedAt\n      deletedAt\n      workspaceId\n      resizeImages {\n        id\n        name\n        description\n        size\n        mimeType\n        url\n        folderId\n        authorId\n        createdAt\n        updatedAt\n        deletedAt\n        workspaceId\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetFile($getFileInput: GetFileInput) {\n    getFile(getFileInput: $getFileInput) {\n      id\n      name\n      description\n      size\n      mimeType\n      url\n      folderId\n      authorId\n      createdAt\n      updatedAt\n      deletedAt\n      workspaceId\n      resizeImages {\n        id\n        name\n        description\n        size\n        mimeType\n        url\n        folderId\n        authorId\n        createdAt\n        updatedAt\n        deletedAt\n        workspaceId\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListMedia($listMediaInput: ListMediaInput) {\n    listMedia(listMediaInput: $listMediaInput) {\n      file {\n        id\n        name\n        description\n        size\n        mimeType\n        url\n        folderId\n        authorId\n        createdAt\n        updatedAt\n        deletedAt\n        workspaceId\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListMedia($listMediaInput: ListMediaInput) {\n    listMedia(listMediaInput: $listMediaInput) {\n      file {\n        id\n        name\n        description\n        size\n        mimeType\n        url\n        folderId\n        authorId\n        createdAt\n        updatedAt\n        deletedAt\n        workspaceId\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ResizeFile($resizeFileInput: ResizeFileInput) {\n    resizeFile(resizeFileInput: $resizeFileInput)\n  }\n"): (typeof documents)["\n  mutation ResizeFile($resizeFileInput: ResizeFileInput) {\n    resizeFile(resizeFileInput: $resizeFileInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreatePost($createPostInput: CreatePostInput!) {\n    createPost(createPostInput: $createPostInput) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation CreatePost($createPostInput: CreatePostInput!) {\n    createPost(createPostInput: $createPostInput) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeletePost($postDeleteInput: PostDeleteInput) {\n    deletePost(postDeleteInput: $postDeleteInput)\n  }\n"): (typeof documents)["\n  mutation DeletePost($postDeleteInput: PostDeleteInput) {\n    deletePost(postDeleteInput: $postDeleteInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPostList($getPostListInput: GetPostListInput) {\n    getPostList(getPostListInput: $getPostListInput) {\n      posts {\n        title\n        content\n        id\n        published\n        author {\n          id\n          name\n        }\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetPostList($getPostListInput: GetPostListInput) {\n    getPostList(getPostListInput: $getPostListInput) {\n      posts {\n        title\n        content\n        id\n        published\n        author {\n          id\n          name\n        }\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPost($getPostInput: GetPostInput!) {\n    getPost(getPostInput: $getPostInput) {\n      id\n      title\n      content\n      published\n      authorId\n      createdAt\n      updatedAt\n      deletedAt\n    }\n  }\n"): (typeof documents)["\n  query GetPost($getPostInput: GetPostInput!) {\n    getPost(getPostInput: $getPostInput) {\n      id\n      title\n      content\n      published\n      authorId\n      createdAt\n      updatedAt\n      deletedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation Restore($postRestoreInput: PostRestoreInput) {\n    restore(postRestoreInput: $postRestoreInput)\n  }\n"): (typeof documents)["\n  mutation Restore($postRestoreInput: PostRestoreInput) {\n    restore(postRestoreInput: $postRestoreInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdatePost($postId: String!, $updatePostInput: UpdatePostInput!) {\n    updatePost(postId: $postId, updatePostInput: $updatePostInput) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation UpdatePost($postId: String!, $updatePostInput: UpdatePostInput!) {\n    updatePost(postId: $postId, updatePostInput: $updatePostInput) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateRole($roleCreateInput: RoleCreateInput!) {\n    createRole(roleCreateInput: $roleCreateInput) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation CreateRole($roleCreateInput: RoleCreateInput!) {\n    createRole(roleCreateInput: $roleCreateInput) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AssignRole($assignRoleInput: AssignRoleInput!) {\n    assignRole(assignRoleInput: $assignRoleInput) {\n      success\n    }\n  }\n"): (typeof documents)["\n  mutation AssignRole($assignRoleInput: AssignRoleInput!) {\n    assignRole(assignRoleInput: $assignRoleInput) {\n      success\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation GetAssignUsers($assignRoleUserInput: AssignRoleUserInput!) {\n    getAssignUsers(assignRoleUserInput: $assignRoleUserInput) {\n      users {\n        id\n        name\n        email\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation GetAssignUsers($assignRoleUserInput: AssignRoleUserInput!) {\n    getAssignUsers(assignRoleUserInput: $assignRoleUserInput) {\n      users {\n        id\n        name\n        email\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nquery GetRole($roleGetInput: RoleGetInput!) {\n  getRole(roleGetInput: $roleGetInput) {\n    id\n    title\n    description\n    type\n    createdAt\n    updatedAt\n    deletedAt\n    privilege {\n      name\n      group\n      id\n      type\n    }\n  }\n}\n"): (typeof documents)["\nquery GetRole($roleGetInput: RoleGetInput!) {\n  getRole(roleGetInput: $roleGetInput) {\n    id\n    title\n    description\n    type\n    createdAt\n    updatedAt\n    deletedAt\n    privilege {\n      name\n      group\n      id\n      type\n    }\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Role {\n    listBasePrivilege {\n      privilege {\n        name\n        group\n        id\n        type\n        createdAt\n        updatedAt\n        deletedAt\n      }\n    }\n  }\n"): (typeof documents)["\n  query Role {\n    listBasePrivilege {\n      privilege {\n        name\n        group\n        id\n        type\n        createdAt\n        updatedAt\n        deletedAt\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteRole($roleDeleteInput: RoleDeleteInput) {\n    deleteRole(roleDeleteInput: $roleDeleteInput)\n  }\n"): (typeof documents)["\n  mutation DeleteRole($roleDeleteInput: RoleDeleteInput) {\n    deleteRole(roleDeleteInput: $roleDeleteInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query RoleList($roleListInput: RoleListInput) {\n    roleList(roleListInput: $roleListInput) {\n      role {\n        title\n        type\n        id\n        description\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"): (typeof documents)["\n  query RoleList($roleListInput: RoleListInput) {\n    roleList(roleListInput: $roleListInput) {\n      role {\n        title\n        type\n        id\n        description\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UnAssignRole($unAssignRoleInput: UnAssignRoleInput!) {\n    unAssignRole(unAssignRoleInput: $unAssignRoleInput) {\n      success\n    }\n  }\n"): (typeof documents)["\n  mutation UnAssignRole($unAssignRoleInput: UnAssignRoleInput!) {\n    unAssignRole(unAssignRoleInput: $unAssignRoleInput) {\n      success\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateRole($roleUpdateInput: RoleUpdateInput!) {\n    updateRole(roleUpdateInput: $roleUpdateInput) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateRole($roleUpdateInput: RoleUpdateInput!) {\n    updateRole(roleUpdateInput: $roleUpdateInput) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CancelSubscription($planId: String!) {\n    cancelSubscription(planId: $planId) {\n      success\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation CancelSubscription($planId: String!) {\n    cancelSubscription(planId: $planId) {\n      success\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateFeedback($createFeedbackInput: CreateFeedbackInput!) {\n    createFeedback(createFeedbackInput: $createFeedbackInput) {\n      id\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation CreateFeedback($createFeedbackInput: CreateFeedbackInput!) {\n    createFeedback(createFeedbackInput: $createFeedbackInput) {\n      id\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateSubscriptionPlan($input: CreateSubscriptionPlanInput!) {\n    createSubscriptionPlan(input: $input) {\n      id\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation CreateSubscriptionPlan($input: CreateSubscriptionPlanInput!) {\n    createSubscriptionPlan(input: $input) {\n      id\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeletePlan($deletePlanInput: DeletePlanInput!) {\n    deletePlan(deletePlanInput: $deletePlanInput) {\n      success\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation DeletePlan($deletePlanInput: DeletePlanInput!) {\n    deletePlan(deletePlanInput: $deletePlanInput) {\n      success\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query PaymentInfo($planId: String!) {\n    paymentInfo(planId: $planId) {\n      planId\n      planName\n      duration\n      currentSubscriptionRemainingAmount\n      newSubscriptionAmount\n      totalAmountToPay\n      currency\n      nextInstallmentDate\n      extendedDays\n      currentActivePlanId\n    }\n  }\n"): (typeof documents)["\n  query PaymentInfo($planId: String!) {\n    paymentInfo(planId: $planId) {\n      planId\n      planName\n      duration\n      currentSubscriptionRemainingAmount\n      newSubscriptionAmount\n      totalAmountToPay\n      currency\n      nextInstallmentDate\n      extendedDays\n      currentActivePlanId\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreatePlanInfo($input: CreatePlanInfoInput!) {\n    createPlanInfo(input: $input) {\n      id\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation CreatePlanInfo($input: CreatePlanInfoInput!) {\n    createPlanInfo(input: $input) {\n      id\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeletePlanInfo($deletePlanInfoInput: DeletePlanInfoInput!) {\n    deletePlanInfo(deletePlanInfoInput: $deletePlanInfoInput) {\n      success\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation DeletePlanInfo($deletePlanInfoInput: DeletePlanInfoInput!) {\n    deletePlanInfo(deletePlanInfoInput: $deletePlanInfoInput) {\n      success\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListPlanInfo($listPlanInfoInput: ListPlanInfoInput!) {\n    listPlanInfo(listPlanInfoInput: $listPlanInfoInput) {\n      planInfoList {\n        id\n        title\n        description\n        feature\n        order\n        enabled\n        planId\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListPlanInfo($listPlanInfoInput: ListPlanInfoInput!) {\n    listPlanInfo(listPlanInfoInput: $listPlanInfoInput) {\n      planInfoList {\n        id\n        title\n        description\n        feature\n        order\n        enabled\n        planId\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdatePlanInfo($input: UpdatePlanInfoInput!) {\n    updatePlanInfo(input: $input) {\n      id\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation UpdatePlanInfo($input: UpdatePlanInfoInput!) {\n    updatePlanInfo(input: $input) {\n      id\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation PurchaseSubscriptionPlan($purchasePlanInput: PurchasePlanInput!) {\n    purchaseSubscriptionPlan(purchasePlanInput: $purchasePlanInput) {\n      transactionId\n      amount\n      currency\n      prefill {\n        name\n        contact\n      }\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation PurchaseSubscriptionPlan($purchasePlanInput: PurchasePlanInput!) {\n    purchaseSubscriptionPlan(purchasePlanInput: $purchasePlanInput) {\n      transactionId\n      amount\n      currency\n      prefill {\n        name\n        contact\n      }\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListSubscriptionPlan($listSubscriptionPlanInput: ListSubscriptionPlanInput!) {\n    listSubscriptionPlan(listSubscriptionPlanInput: $listSubscriptionPlanInput) {\n      subscriptionPlans {\n        id\n        name\n        description\n        price\n        currency\n        durationDays\n        isActive\n        createdAt\n        updatedAt\n        deletedAt\n        isActivatedForUser\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListSubscriptionPlan($listSubscriptionPlanInput: ListSubscriptionPlanInput!) {\n    listSubscriptionPlan(listSubscriptionPlanInput: $listSubscriptionPlanInput) {\n      subscriptionPlans {\n        id\n        name\n        description\n        price\n        currency\n        durationDays\n        isActive\n        createdAt\n        updatedAt\n        deletedAt\n        isActivatedForUser\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateSubscriptionPlan($input: UpdateSubscriptionPlanInput!) {\n    updateSubscriptionPlan(input: $input) {\n      id\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateSubscriptionPlan($input: UpdateSubscriptionPlanInput!) {\n    updateSubscriptionPlan(input: $input) {\n      id\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetUserPermission {\n    getUserPermission {\n      privilege {\n        group\n        id\n        type\n        name\n      }\n      roles {\n        id\n        title\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetUserPermission {\n    getUserPermission {\n      privilege {\n        group\n        id\n        type\n        name\n      }\n      roles {\n        id\n        title\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetUsers($getUsersInput: GetUsersInput) {\n    getUsers(getUsersInput: $getUsersInput) {\n      email\n      name\n      id\n    }\n  }\n"): (typeof documents)["\n  query GetUsers($getUsersInput: GetUsersInput) {\n    getUsers(getUsersInput: $getUsersInput) {\n      email\n      name\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation GetUsersForAssign($assignRoleUserInput: GetUserForAssignInput!) {\n    getUsersForAssign(assignRoleUserInput: $assignRoleUserInput) {\n      users {\n        id\n        name\n        email\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation GetUsersForAssign($assignRoleUserInput: GetUserForAssignInput!) {\n    getUsersForAssign(assignRoleUserInput: $assignRoleUserInput) {\n      users {\n        id\n        name\n        email\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateProfile($updateProfileInput: UpdateProfileInput) {\n    updateProfile(updateProfileInput: $updateProfileInput) {\n      success\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateProfile($updateProfileInput: UpdateProfileInput) {\n    updateProfile(updateProfileInput: $updateProfileInput) {\n      success\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateWorkspace($createWorkspaceInput: CreateWorkspaceInput!) {\n    createWorkspace(createWorkspaceInput: $createWorkspaceInput) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation CreateWorkspace($createWorkspaceInput: CreateWorkspaceInput!) {\n    createWorkspace(createWorkspaceInput: $createWorkspaceInput) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteWorkSpace($deleteWorkspaceInput: WorkspaceDeleteInput) {\n    deleteWorkSpace(deleteWorkspaceInput: $deleteWorkspaceInput)\n  }\n"): (typeof documents)["\n  mutation DeleteWorkSpace($deleteWorkspaceInput: WorkspaceDeleteInput) {\n    deleteWorkSpace(deleteWorkspaceInput: $deleteWorkspaceInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SendInvitation($sendInvitationInput: SendInvitationInput!) {\n    sendInvitation(sendInvitationInput: $sendInvitationInput) {\n      success\n    }\n  }\n"): (typeof documents)["\n  mutation SendInvitation($sendInvitationInput: SendInvitationInput!) {\n    sendInvitation(sendInvitationInput: $sendInvitationInput) {\n      success\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AcceptInvitation($acceptInvitationInput: AcceptInvitationInput!) {\n    acceptInvitation(acceptInvitationInput: $acceptInvitationInput)\n  }\n"): (typeof documents)["\n  mutation AcceptInvitation($acceptInvitationInput: AcceptInvitationInput!) {\n    acceptInvitation(acceptInvitationInput: $acceptInvitationInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListWorkSpace($listWorkspaceInput: ListWorkSpaceInput) {\n    listWorkSpace(listWorkspaceInput: $listWorkspaceInput) {\n      workspace {\n        name\n        id\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListWorkSpace($listWorkspaceInput: ListWorkSpaceInput) {\n    listWorkSpace(listWorkspaceInput: $listWorkspaceInput) {\n      workspace {\n        name\n        id\n        createdAt\n        updatedAt\n        deletedAt\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteMembership($membershipDeleteInput: MembershipDeleteInput) {\n    deleteMembership(membershipDeleteInput: $membershipDeleteInput)\n  }\n"): (typeof documents)["\n  mutation DeleteMembership($membershipDeleteInput: MembershipDeleteInput) {\n    deleteMembership(membershipDeleteInput: $membershipDeleteInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListMemberships($listMembershipsInput: ListMembershipInput!) {\n    listMemberships(listMembershipsInput: $listMembershipsInput) {\n      memberships {\n        id\n        workspaceId\n        isOwner\n        isAccepted\n        user {\n          id\n          name\n          email\n        }\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListMemberships($listMembershipsInput: ListMembershipInput!) {\n    listMemberships(listMembershipsInput: $listMembershipsInput) {\n      memberships {\n        id\n        workspaceId\n        isOwner\n        isAccepted\n        user {\n          id\n          name\n          email\n        }\n      }\n      pagination {\n        totalPage\n        currentPage\n        perPage\n        totalRows\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RestoreMembership($membershipDeleteInput: MemberShipRestoreInput) {\n    restoreMembership(membershipDeleteInput: $membershipDeleteInput)\n  }\n"): (typeof documents)["\n  mutation RestoreMembership($membershipDeleteInput: MemberShipRestoreInput) {\n    restoreMembership(membershipDeleteInput: $membershipDeleteInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation Mutation($restoreWorkspaceInput: WorkspaceRestoreInput) {\n    restoreWorkSpace(restoreWorkspaceInput: $restoreWorkspaceInput)\n  }\n"): (typeof documents)["\n  mutation Mutation($restoreWorkspaceInput: WorkspaceRestoreInput) {\n    restoreWorkSpace(restoreWorkspaceInput: $restoreWorkspaceInput)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateWorkspace($updateWorkspaceInput: UpdateWorkspaceInput!) {\n    updateWorkspace(updateWorkspaceInput: $updateWorkspaceInput) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateWorkspace($updateWorkspaceInput: UpdateWorkspaceInput!) {\n    updateWorkspace(updateWorkspaceInput: $updateWorkspaceInput) {\n      id\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;