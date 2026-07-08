// A API sempre envia datas em ISO-8601 UTC; converte para o fuso local só na exibição.
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(isoDate))
}
