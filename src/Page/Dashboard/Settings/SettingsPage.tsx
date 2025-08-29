import { Button, Checkbox, Switch, Textarea, TextInput } from '@mantine/core';
import { AppSettingGroup, AppSettingKey, AppType, ConfigDataType, EmailMethodEnum } from 'gql/graphql';
import { useMutation, useQuery } from '@apollo/client';
import { GET_SETTINGS_LIST } from 'graphql/app-settings/get-settings.query';
import { z } from 'zod';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Fragment, useEffect, useState } from 'react';
import { UPDATE_APP_SETTINGS } from 'graphql/app-settings/update-app-setting.mutation';
import { AxiosClient } from 'Lib/axiosConfig';
import { successMessageToast } from 'Lib/toastMessages';

const schema = z.object({
  settings: z.array(
    z.array(
      z.array(
        z.object({
          id: z.string().min(1, 'ID is required'),
          key: z.string().min(1, 'Key is required'),
          configDataType: z.string().min(1, 'Config data type is required'),
          value: z.string(),
          description: z.string().optional(),
          appType: z.string(),
          isSecret: z.boolean().default(false),
          file: z.instanceof(File).optional().nullable(),
          group: z.string(),
        }),
      ),
    ),
  ),
});

type IFormData = z.infer<typeof schema>;

const SettingsPage = () => {
  const { data, refetch } = useQuery(GET_SETTINGS_LIST);
  const [updateSettings] = useMutation(UPDATE_APP_SETTINGS);
  const [fileUploads, setFileUploads] = useState<Record<string, { file: File; preview: string } | null>>({});
  const [emailMethod, setEmailMethod] = useState<EmailMethodEnum>(EmailMethodEnum.Ses);

  // Form setup
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: IFormData) => {
    updateSettings({
      variables: {
        updateSettingsInput: {
          settings: data.settings.flat(2).map((setting) => ({
            id: setting.id,
            isSecret: setting.isSecret,
            description: setting.description,
            configDataType: setting.configDataType as ConfigDataType,
            appType: setting.appType as AppType,
            key: setting.key as AppSettingKey,
            value: setting.configDataType === ConfigDataType.Text ? setting.value : '',
            group: setting.group as AppSettingGroup,
          })),
          emailMethod: emailMethod,
        },
      },
      onCompleted: () => {
        refetch();
        successMessageToast('Settings updated successfully!');
      },
    });
    if (!fileUploads || Object.keys(fileUploads).length === 0) return;
    const formData = new FormData();
    Object.entries(fileUploads).forEach(([configId, fileData]) => {
      if (fileData?.file) {
        formData.append('files', fileData.file);
        formData.append('configIds', configId);
      }
    });
    await AxiosClient.post('/upload-configs', formData);
  };

  useEffect(() => {
    if (data?.getSettings) {
      reset({
        settings: data.getSettings.settings.map((appTypeGroup) =>
          appTypeGroup.appTypeGroup.map((group) =>
            group.settings.map((setting) => ({
              id: setting.id,
              key: setting.key,
              value: setting.value ?? '',
              description: setting.description ?? '',
              appType: setting.appType,
              isSecret: setting.isSecret || false,
              configDataType: setting.configDataType,
              file: null,
              group: setting.group,
            })),
          ),
        ),
      });
      setEmailMethod(data.getSettings.emailMethod);
    }
  }, [data?.getSettings, reset]);

  // Revoke URL on unmount (memory leak prevention)
  useEffect(() => {
    return () => {
      Object.values(fileUploads).forEach((fileData) => {
        if (fileData?.preview) {
          URL.revokeObjectURL(fileData.preview);
        }
      });
    };
  }, []);

  return (
    <div className='p-4 xl:p-6 2xl:px-16'>
      <h2 className='text-2xl font-bold'>App Configs</h2>
      <p className='text-sm font-light mt-0 mb-4 xl:mb-8'>
        Manage global settings that control how the application behaves across environments.
      </p>
      <form
        className='flex flex-col gap-8'
        onSubmit={handleSubmit(onSubmit)}>
        {data?.getSettings.settings.map((appTypeGroup, appTypeGroupIndex) => (
          <div
            key={appTypeGroup.appType}
            className='flex flex-col gap-2 bg-gray-100 rounded-xl p-4 2xl:px-8'>
            <div className='flex gap-3'>
              <h3 className='font-semibold text-xl mb-2'>{appTypeGroup.appType}</h3>
              {appTypeGroup.appType === AppType.Backend && (
                <Switch
                  size='lg'
                  onLabel={EmailMethodEnum.Ses}
                  offLabel={EmailMethodEnum.Smtp}
                  checked={emailMethod === EmailMethodEnum.Ses}
                  onChange={(e) => setEmailMethod(e.currentTarget.checked ? EmailMethodEnum.Ses : EmailMethodEnum.Smtp)}
                />
              )}
            </div>
            <div className='grid grid-cols-1 gap-6 '>
              {appTypeGroup.appTypeGroup.map((settingGroup, groupIndex) => {
                return (
                  <Fragment key={settingGroup.group}>
                    <div
                      key={settingGroup.group}
                      className={`flex-col gap-2 bg-gray-200 rounded-xl p-4 ${(emailMethod === 'SES' && settingGroup.group === 'SMTP') || (emailMethod === 'SMTP' && settingGroup.group === 'SES') ? 'hidden' : 'flex'} `}>
                      <h3 className='font-semibold text-lg'>{settingGroup.group}</h3>
                      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                        {settingGroup.settings.map((setting, settingIndex) => {
                          const configType = watch(`settings.${appTypeGroupIndex}.${groupIndex}.${settingIndex}.configDataType`);
                          return (
                            <div
                              key={setting.id}
                              className='flex flex-col gap-2 p-4 rounded-xl bg-white shadow-md'>
                              <h4 className='font-semibold capitalize'>{setting.key.replace('_', ' ').toLowerCase()}</h4>
                              <div className='w-full flex justify-between items-center gap-6'>
                                {configType === ConfigDataType.File ? (
                                  <>
                                    <div className='flex items-end gap-2'>
                                      {(fileUploads?.[setting.id]?.preview || setting.value) && (
                                        <img
                                          src={fileUploads?.[setting.id]?.preview ?? setting.value}
                                          alt={setting.key}
                                          className='h-16 w-16 flex-1 object-cover object-center rounded-md border'
                                        />
                                      )}
                                      <label
                                        htmlFor={`settings.${appTypeGroupIndex}.${groupIndex}.${settingIndex}.file`}
                                        className='cursor-pointer p-1 px-2 text-xs bg-amber-500 text-white rounded-md'>
                                        <input
                                          id={`settings.${appTypeGroupIndex}.${groupIndex}.${settingIndex}.file`}
                                          type='file'
                                          className='hidden'
                                          onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                              const previewUrl = URL.createObjectURL(file);
                                              setFileUploads((prev) => ({
                                                ...prev,
                                                [setting.id]: { file, preview: previewUrl },
                                              }));
                                            } else {
                                              setFileUploads((prev) => ({ ...prev, [setting.id]: null }));
                                            }
                                          }}
                                        />
                                        {setting.value || fileUploads?.[setting.id]?.preview ? 'Update File' : 'Upload File'}
                                      </label>
                                    </div>
                                  </>
                                ) : (
                                  <Controller
                                    name={`settings.${appTypeGroupIndex}.${groupIndex}.${settingIndex}.value`}
                                    control={control}
                                    render={({ field }) => (
                                      <TextInput
                                        className='flex-1'
                                        classNames={{ label: 'text-gray-500' }}
                                        label='Value'
                                        {...field}
                                        disabled={!!setting.isSecret}
                                        value={field.value ?? ''}
                                        error={errors.settings?.[appTypeGroupIndex]?.[groupIndex]?.[settingIndex]?.value?.message}
                                      />
                                    )}
                                  />
                                )}
                                <Controller
                                  name={`settings.${appTypeGroupIndex}.${groupIndex}.${settingIndex}.isSecret`}
                                  control={control}
                                  render={({ field }) => (
                                    <Checkbox
                                      className={`self-end mb-2 ${setting.configDataType === ConfigDataType.File ? 'hidden' : ''} `}
                                      label='Secured'
                                      checked={field.value ?? false}
                                      onChange={(e) => field.onChange(e.target.checked)}
                                      disabled={setting.configDataType === ConfigDataType.File}
                                    />
                                  )}
                                />
                              </div>
                              <Controller
                                name={`settings.${appTypeGroupIndex}.${groupIndex}.${settingIndex}.description`}
                                control={control}
                                render={({ field }) => (
                                  <Textarea
                                    classNames={{ label: 'text-gray-500' }}
                                    label='Description'
                                    {...field}
                                  />
                                )}
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </Fragment>
                );
              })}
            </div>
          </div>
        ))}
        <Button
          className='ms-auto'
          type='submit'>
          Update
        </Button>
      </form>
    </div>
  );
};

export default SettingsPage;
