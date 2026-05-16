import {
  Stack,
  Title,
  TextInput,
  Textarea,
  Button,
  Paper,
  Group,
  Text,
  Box,
} from '@mantine/core';
import { useForm } from '@mantine/form';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { notifications } from '@mantine/notifications';
import { IconArrowLeft, IconPackage } from '@tabler/icons-react';
import api from '../api/axios';

const CreateDonation = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: '',
    quantity: '',
    location: '',
    pickupTime: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Food title is required';
    if (!form.quantity.trim()) newErrors.quantity = 'Quantity is required';
    if (!form.location.trim()) newErrors.location = 'Location is required';
    if (!form.pickupTime.trim()) newErrors.pickupTime = 'Pickup time is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await api.post('/api/donations', form);
      notifications.show({
        title: 'Donation created!',
        message: 'Your donation is now available for volunteers.',
        color: 'green',
      });
      navigate('/donor/donations');
    } catch (err) {
      notifications.show({
        title: 'Error',
        message: err.response?.data?.message || 'Failed to create donation',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack gap="xl" maw={600}>
      <Group>
        <Button
          variant="subtle"
          leftSection={<IconArrowLeft size={16} />}
          onClick={() => navigate('/donor')}
          color="gray"
        >
          Back
        </Button>
      </Group>

      <Box>
        <Group gap={8} mb={4}>
          <IconPackage size={20} color="var(--mantine-color-green-6)" />
          <Title order={2}>Create Donation</Title>
        </Group>
        <Text c="dimmed">Fill in the details about the food you want to donate.</Text>
      </Box>

      <Paper withBorder p="xl" radius="lg">
        <Stack gap="md">
          <TextInput
            label="Food Title"
            placeholder="e.g. Fresh vegetables, Cooked rice..."
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            error={errors.title}
            required
          />
          <TextInput
            label="Quantity"
            placeholder="e.g. 5 kg, 20 servings, 3 boxes..."
            value={form.quantity}
            onChange={(e) => handleChange('quantity', e.target.value)}
            error={errors.quantity}
            required
          />
          <TextInput
            label="Pickup Location"
            placeholder="Enter full address or landmark"
            value={form.location}
            onChange={(e) => handleChange('location', e.target.value)}
            error={errors.location}
            required
          />
          <TextInput
            label="Pickup Time"
            placeholder="e.g. Today 5 PM, Tomorrow 10 AM..."
            value={form.pickupTime}
            onChange={(e) => handleChange('pickupTime', e.target.value)}
            error={errors.pickupTime}
            required
          />
          <Textarea
            label="Additional Notes"
            placeholder="Any special instructions, dietary info, or notes..."
            value={form.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            rows={3}
          />

          <Group justify="flex-end" mt="sm">
            <Button variant="default" onClick={() => navigate('/donor')}>
              Cancel
            </Button>
            <Button color="green" loading={loading} onClick={handleSubmit}>
              Post Donation
            </Button>
          </Group>
        </Stack>
      </Paper>
    </Stack>
  );
};

export default CreateDonation;
