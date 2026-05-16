import { Paper, Text, Badge, Group, Stack, Button, Avatar, Box } from '@mantine/core';
import {
  IconMapPin,
  IconClock,
  IconPackage,
  IconUser,
  IconCheck,
  IconPlayerPlay,
} from '@tabler/icons-react';

const STATUS_COLORS = {
  pending: 'yellow',
  accepted: 'blue',
  completed: 'green',
};

const DonationCard = ({ donation, onAccept, onComplete, userRole }) => {
  const statusColor = STATUS_COLORS[donation.status] || 'gray';

  return (
    <Paper withBorder p="md" radius="md">
      <Stack gap="sm">
        <Group justify="space-between" align="flex-start">
          <Text fw={700} size="md" lineClamp={1} style={{ flex: 1 }}>
            {donation.title}
          </Text>
          <Badge color={statusColor} variant="light" tt="capitalize">
            {donation.status}
          </Badge>
        </Group>

        <Group gap="xs" wrap="wrap">
          <Group gap={4}>
            <IconPackage size={14} color="var(--mantine-color-gray-6)" />
            <Text size="sm" c="dimmed">
              {donation.quantity}
            </Text>
          </Group>
          <Group gap={4}>
            <IconMapPin size={14} color="var(--mantine-color-gray-6)" />
            <Text size="sm" c="dimmed" lineClamp={1}>
              {donation.location}
            </Text>
          </Group>
          <Group gap={4}>
            <IconClock size={14} color="var(--mantine-color-gray-6)" />
            <Text size="sm" c="dimmed">
              {donation.pickupTime}
            </Text>
          </Group>
        </Group>

        {donation.notes && (
          <Text size="sm" c="dimmed" lineClamp={2}>
            {donation.notes}
          </Text>
        )}

        <Group justify="space-between" align="center">
          {donation.donor && (
            <Group gap={6}>
              <Avatar src={donation.donor.picture} size={22} radius="xl">
                {donation.donor.name?.charAt(0)}
              </Avatar>
              <Text size="xs" c="dimmed">
                {donation.donor.name}
              </Text>
            </Group>
          )}

          <Group gap="xs" ml="auto">
            {userRole === 'volunteer' && donation.status === 'pending' && onAccept && (
              <Button
                size="xs"
                color="blue"
                leftSection={<IconPlayerPlay size={12} />}
                onClick={() => onAccept(donation._id)}
              >
                Accept
              </Button>
            )}
            {userRole === 'volunteer' &&
              donation.status === 'accepted' &&
              donation.acceptedBy &&
              onComplete && (
                <Button
                  size="xs"
                  color="green"
                  leftSection={<IconCheck size={12} />}
                  onClick={() => onComplete(donation._id)}
                >
                  Complete
                </Button>
              )}
          </Group>
        </Group>
      </Stack>
    </Paper>
  );
};

export default DonationCard;
