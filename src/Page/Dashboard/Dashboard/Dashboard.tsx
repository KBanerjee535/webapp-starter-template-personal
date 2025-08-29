import { Badge, Container, Grid, SimpleGrid, Skeleton } from '@mantine/core';
import { Card, Group, Text } from '@mantine/core';

const PRIMARY_COL_HEIGHT = '300px';

export default function Dashboard() {
  const SECONDARY_COL_HEIGHT = `calc(${PRIMARY_COL_HEIGHT} / 2 - var(--mantine-spacing-md) / 2)`;
  return (
    <Container fluid>
      <div className=' grid grid-cols-12 gap-4 mt-4'>
        <Card
          className=' col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-6  '
          shadow='sm'
          padding='lg'
          radius='md'>
          <Card.Section
            component='a'
            href='https://mantine.dev/'>
            <div className=' w-full object-cover h-80 bg-gray-200'></div>
          </Card.Section>

          <Group
            justify='space-between'
            mt='md'
            mb='xs'>
            <Text fw={500}>Lorem, ipsum dolor.</Text>
            <Badge className=' bg-gray-200'>dolor sit</Badge>
          </Group>

          <Text
            className=' mt-5'
            size='sm'
            c='dimmed'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione odit autem eum similique in, accusantium nesciunt
            magni! Architecto velit officia quisquam harum sapiente! Ullam, in?
          </Text>
        </Card>

        <Card
          withBorder
          className=' col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-6 '
          shadow='sm'
          radius='md'>
          <Card.Section
            withBorder
            inheritPadding
            py='xs'>
            <Text fw={500}>Lorem ipsum.</Text>
          </Card.Section>

          <Text
            mt='sm'
            c='dimmed'
            size='sm'>
            <Text
              span
              inherit
              c='var(--mantine-color-anchor)'>
              Lorem ipsum dolor.
            </Text>{' '}
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis ipsam praesentium quibusdam, veritatis porro
            dolore?
          </Text>

          <Card.Section mt='sm'>
            <div className=' w-full object-cover h-60 bg-gray-200'></div>
          </Card.Section>

          <Card.Section
            inheritPadding
            mt='sm'
            pb='md'>
            <SimpleGrid cols={3}>
              {new Array(3).fill('').map((_, index) => (
                <div key={index} className=' w-full object-cover h-32 rounded-lg bg-gray-200'></div>
              ))}
            </SimpleGrid>
          </Card.Section>
        </Card>

        <SimpleGrid
          className='col-span-12'
          cols={{ base: 1, sm: 2 }}
          spacing='md'>
          <Skeleton
            height={PRIMARY_COL_HEIGHT}
            radius='md'
            animate={false}
          />
          <Grid gutter='md'>
            <Grid.Col>
              <Skeleton
                height={SECONDARY_COL_HEIGHT}
                radius='md'
                animate={false}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Skeleton
                height={SECONDARY_COL_HEIGHT}
                radius='md'
                animate={false}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Skeleton
                height={SECONDARY_COL_HEIGHT}
                radius='md'
                animate={false}
              />
            </Grid.Col>
          </Grid>
        </SimpleGrid>
      </div>
    </Container>
  );
}
