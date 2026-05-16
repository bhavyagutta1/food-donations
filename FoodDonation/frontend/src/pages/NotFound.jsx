import { Center, Stack, Title, Text, Button } from '@mantine/core';
import { IconError404 } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <Center h="100vh">
      <Stack align="center" gap="md">
        <IconError404 size={64} color="var(--mantine-color-gray-4)" />
        <Title order={2}>Page Not Found</Title>
        <Text c="dimmed">The page you're looking for doesn't exist.</Text>
        <Button onClick={() => navigate('/')}>Go Home</Button>
      </Stack>
    </Center>
  );
};

export default NotFound;
