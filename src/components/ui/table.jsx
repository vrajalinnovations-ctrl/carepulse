import { cx, ORGANIC_SURFACES } from '../../lib/ui-helpers';

const Table = ({
  columns = [],
  data = [],
  className = '',
  emptyMessage = 'No records found',
  rowClassName = '',
  headerClassName = '',
  cellPadding = 'px-4 py-3.5',
  rowKey = 'id',
  onRowClick,
}) => {
  const getAlignClass = (align) => {
    switch (align) {
      case 'right':
      case 'end':
        return 'text-end';
      case 'center':
        return 'text-center';
      default:
        return 'text-start';
    }
  };

  return (
    <div className={cx('w-full overflow-hidden', className)}>
      <div className="w-full overflow-x-auto">
        <table className="w-full text-sm text-start border-collapse">
          <thead>
            <tr
              className={cx(
                'border-b text-xs font-medium',
                'bg-white/40 dark:bg-white/5',
                ORGANIC_SURFACES.hairline,
                ORGANIC_SURFACES.textMuted,
                headerClassName
              )}
            >
              {columns.map((col, idx) => (
                <th
                  key={`${col.key || idx}`}
                  className={cx(cellPadding, getAlignClass(col.align), 'whitespace-nowrap', col.className)}
                >
                  {col.title}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className={cx('divide-y divide-stone-200/60 dark:divide-white/10', ORGANIC_SURFACES.textSecondary)}>
            {data.length > 0 ? (
              data.map((row, rowIndex) => (
                <tr
                  key={row[rowKey] ?? rowIndex}
                  onClick={() => onRowClick?.(row)}
                  className={cx(
                    'transition-colors duration-150 hover:bg-primary/5 dark:hover:bg-white/5',
                    onRowClick && 'cursor-pointer',
                    rowClassName
                  )}
                >
                  {columns.map((col, colIndex) => (
                    <td
                      key={`${col.key || colIndex}`}
                      className={cx(cellPadding, getAlignClass(col.align), col.className)}
                    >
                      {col.render ? col.render(row[col.key], row, rowIndex) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className={cx('px-4 py-12 text-center text-sm', ORGANIC_SURFACES.textMuted)}
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
