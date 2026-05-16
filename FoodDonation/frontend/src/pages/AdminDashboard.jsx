import {
  Stack,
  Title,
  Text,
  SimpleGrid,
  Box,
  Group,
  Tabs,
  Table,
  Badge,
  Avatar,
  Paper,
  Loader,
  Center,
} from '@mantine/core';
import {
  IconShield,
  IconUsers,
  IconPackage,
  IconCheck,
  IconClock,
  IconLeaf,
  IconHeart,
  IconChartBar,
} from '@tabler/icons-react';

import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import StatsCard from '../components/StatsCard';
import api from '../api/axios';

const ROLE_COLORS = { donor: 'green', volunteer: 'blue', admin: 'red' };
const STATUS_COLORS = { pending: 'yellow', accepted: 'blue', completed: 'green' };

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [statsRes, usersRes, donationsRes] = await Promise.all([
          api.get('/api/admin/stats'),
          api.get('/api/admin/users'),
          api.get('/api/admin/donations'),
        ]);
        setStats(statsRes.data.stats);
        setUsers(usersRes.data.users || []);
        setDonations(donationsRes.data.donations || []);
      } catch (err) {
        console.error('Admin fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) {
    return (
      <Center h={400}>
        <Loader color="red" />
      </Center>
    );
  }

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <Stack gap="xl">
      {/* Header */}
      <Box
        p="xl"
        style={{
          background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
          borderRadius: 16,
        }}
      >
        <Group gap={8} mb={4}>
          <IconShield size={20} color="var(--mantine-color-red-7)" />
          <Text size="sm" c="red.7" fw={600}>
            Admin Portal
          </Text>
        </Group>
        <Title order={2} style={{ letterSpacing: '-0.5px' }}>
          Platform Overview
        </Title>
        <Text c="dimmed" mt={4}>
          Monitor all activity across FoodBridge.
        </Text>
      </Box>

      {/* Stats */}
      {stats && (
        <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="md">
          <StatsCard title="Total Users" value={stats.totalUsers} icon={IconUsers} color="red" />
          <StatsCard title="Donors" value={stats.totalDonors} icon={IconLeaf} color="green" />
          <StatsCard
            title="Volunteers"
            value={stats.totalVolunteers}
            icon={IconHeart}
            color="blue"
          />
          <StatsCard
            title="Total Requests"
            value={stats.totalRequests}
            icon={IconPackage}
            color="violet"
          />
        </SimpleGrid>
      )}

      {stats && (
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
          <StatsCard
            title="Pending"
            value={stats.pendingRequests}
            icon={IconClock}
            color="yellow"
          />
          <StatsCard
            title="Accepted"
            value={stats.acceptedRequests}
            icon={IconChartBar}
            color="orange"
          />
          <StatsCard
            title="Completed"
            value={stats.completedRequests}
            icon={IconCheck}
            color="teal"
          />
        </SimpleGrid>
      )}

      {/* Tabs */}
      <Tabs defaultValue="users" color="red">
        <Tabs.List>
          <Tabs.Tab value="users" leftSection={<IconUsers size={14} />}>
            Users ({users.length})
          </Tabs.Tab>
          <Tabs.Tab value="donations" leftSection={<IconPackage size={14} />}>
            Donations ({donations.length})
          </Tabs.Tab>
        </Tabs.List>

        {/* Users Table */}
        <Tabs.Panel value="users" pt="lg">
          <Paper withBorder radius="md" style={{ overflow: 'hidden' }}>
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>User</Table.Th>
                  <Table.Th>Email</Table.Th>
                  <Table.Th>Role</Table.Th>
                  <Table.Th>Joined</Table.Th>
                  <Table.Th>Deliveries</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {users.map((u) => (
                  <Table.Tr key={u._id}>
                    <Table.Td>
                      <Group gap="sm">
                        <Avatar src={u.picture} size={32} radius="xl" color={u.roles?.includes("donor") ? "green" : u.roles?.includes("volunteer") ? "blue" : "gray"}>
                          {u.name?.charAt(0)}
                        </Avatar>
                        <Text size="sm" fw={500}>
                          {u.name}
                        </Text>
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" c="dimmed">
                        {u.email}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      {u.roles?.length > 0 ? (
                        <Badge
                          color={u.roles?.includes("donor") ? "green" : u.roles?.includes("volunteer") ? "blue" : "gray"}
                          variant="light"
                          tt="capitalize"
                          size="sm"
                        >
                          {u.roles?.join(", ") || "No role"}
                        </Badge>
                      ) : (
                        <Badge color="gray" variant="light" size="sm">
                          No role
                        </Badge>
                      )}
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" c="dimmed">
                        {formatDate(u.createdAt)}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">{u.completedDeliveries}</Text>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Paper>
        </Tabs.Panel>

        {/* Donations Table */}
        <Tabs.Panel value="donations" pt="lg">
          <Paper withBorder radius="md" style={{ overflow: 'hidden' }}>
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Title</Table.Th>
                  <Table.Th>Donor</Table.Th>
                  <Table.Th>Location</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Accepted By</Table.Th>
                  <Table.Th>Created</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {donations.map((d) => (
                  <Table.Tr key={d._id}>
                    <Table.Td>
                      <Text size="sm" fw={500} lineClamp={1}>
                        {d.title}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {d.quantity}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">{d.donor?.name || '—'}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" c="dimmed" lineClamp={1}>
                        {d.location}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Badge
                        color={STATUS_COLORS[d.status] || 'gray'}
                        variant="light"
                        tt="capitalize"
                        size="sm"
                      >
                        {d.status}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" c="dimmed">
                        {d.acceptedBy?.name || '—'}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" c="dimmed">
                        {formatDate(d.createdAt)}
                      </Text>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Paper>
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
};

export default AdminDashboard;
