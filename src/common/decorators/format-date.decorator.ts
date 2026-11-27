import { Transform } from 'class-transformer';

/**
 * 日期格式化装饰器
 * @param format 'date' => yyyy-MM-dd | 'datetime' => yyyy-MM-dd HH:mm:ss
 */
export function FormatDate(format: 'date' | 'datetime' = 'date') {
  return Transform(({ value }) => {
    if (!value) return null;
    const d = new Date(value);
    const pad = (n: number) => String(n).padStart(2, '0');
    const dateStr = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    if (format === 'datetime') {
      return `${dateStr} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    }
    return dateStr;
  });
}
