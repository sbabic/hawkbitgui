'use client';

import { useForm } from 'react-hook-form';
import TextArea from '@/app/components/text-area';
import Input from '@/app/components/input';
import Checkbox from '@/app/components/checkbox';
import FormControl from '@/app/components/form-control';
import { useEffect } from 'react';
import { CreateDistributionSetInput } from '@/services/distribution-sets-services.types';
import { ActionButtons } from '@/app/components/action-buttons';
import { DistributionSetType } from '@/entities/distribution-set-type';
import Select from '@/app/components/select';
import Form from '@/app/components/form';
import { CreateDistributionSetFormData, CreateDistributionSetSchema } from './types';
import { zodResolver } from '@hookform/resolvers/zod';

export interface DistributionSetFormProps {
  defaultValues?: Partial<CreateDistributionSetInput>;
  distributionSetTypes: DistributionSetType[];
  onSubmit: (data: CreateDistributionSetFormData) => void;
  onCancel: () => void;
}

export default function DistributionSetForm({ defaultValues, distributionSetTypes, onSubmit, onCancel }: DistributionSetFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateDistributionSetFormData>({
    defaultValues: {
      locked: false,
      requiredMigrationStep: false,
      modules: [],
      ...defaultValues,
    },
    resolver: zodResolver(CreateDistributionSetSchema),
  });

  const isEditMode = !!defaultValues;

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  const typeOptions = distributionSetTypes.map((type) => ({ id: type.key, label: type.name }));

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormControl id='name' label='Name' required errorMessage={errors.name?.message}>
        <Input id='name' type='text' placeholder='Enter the distribution set name' {...register('name', { required: 'This field is required' })} />
      </FormControl>

      <FormControl id='description' label='Description'>
        <TextArea id='description' placeholder='Enter the description of the entity' {...register('description')} />
      </FormControl>

      <FormControl id='version' label='Version' required errorMessage={errors.version?.message}>
        <Input id='version' type='text' placeholder='Enter package version' {...register('version')} />
      </FormControl>

      <FormControl id='type' label='Type' required errorMessage={errors.type?.message}>
        <Select id='type' {...register('type')} disabled={isEditMode}>
          <option value=''>Select a type</option>
          {typeOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </Select>
      </FormControl>

      {/* A new distribution set has no modules yet: locking makes sense only when editing */}
      {isEditMode && (
        <FormControl id='locked'>
          <Checkbox id='locked' description='Locked' {...register('locked')} />
        </FormControl>
      )}

      <FormControl id='requiredMigrationStep'>
        <Checkbox id='requiredMigrationStep' description='Required Migration Step' {...register('requiredMigrationStep')} />
      </FormControl>

      <ActionButtons>
        <ActionButtons.Primary type='submit'>Save</ActionButtons.Primary>
        <ActionButtons.Secondary onClick={onCancel}>Cancel</ActionButtons.Secondary>
      </ActionButtons>
    </Form>
  );
}
