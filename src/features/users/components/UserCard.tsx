import styled from 'styled-components/native'
import { Button } from '@/components/Button'
import { formatDate } from '@/utils/format'
import type { User } from '../types'

const Card = styled.View`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md}px;
  padding: ${({ theme }) => theme.spacing.md}px;
  gap: ${({ theme }) => theme.spacing.xs}px;
`

const Row = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`

const Name = styled.Text`
  font-size: ${({ theme }) => theme.font.sizes.md}px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`

const Detail = styled.Text`
  font-size: ${({ theme }) => theme.font.sizes.sm}px;
  color: ${({ theme }) => theme.colors.textMuted};
`

interface UserCardProps {
  user: User
  onDelete: (id: string) => void
  isDeleting?: boolean
}

export function UserCard({ user, onDelete, isDeleting }: UserCardProps) {
  return (
    <Card>
      <Row>
        <Name>{user.name}</Name>
        <Button
          title="Excluir"
          variant="danger"
          disabled={isDeleting}
          onPress={() => onDelete(user.id)}
        />
      </Row>
      <Detail>{user.email}</Detail>
      <Detail>Criado em {formatDate(user.createdAt)}</Detail>
    </Card>
  )
}
