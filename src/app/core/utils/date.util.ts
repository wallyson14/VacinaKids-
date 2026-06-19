/** Utilitários de data centralizados para manter o cálculo consistente. */
export class DateUtil {
  /** Soma `months` meses a uma data ISO de nascimento e retorna um Date. */
  static addMonths(isoDate: string, months: number): Date {
    const base = new Date(isoDate + 'T00:00:00');
    const result = new Date(base);
    result.setMonth(result.getMonth() + months);
    return result;
  }

  /** Converte um Date para string ISO curta (YYYY-MM-DD). */
  static toIso(date: Date): string {
    return date.toISOString().slice(0, 10);
  }

  /** Formata uma data ISO no padrão brasileiro (dd/mm/aaaa). */
  static formatBr(isoDate: string): string {
    if (!isoDate) return '';
    const [y, m, d] = isoDate.slice(0, 10).split('-');
    return `${d}/${m}/${y}`;
  }

  /** Mesma formatação a partir de um Date. */
  static formatBrDate(date: Date): string {
    return DateUtil.formatBr(DateUtil.toIso(date));
  }

  /** Início do dia atual — usado como referência nos cálculos de status. */
  static today(): Date {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }
}
