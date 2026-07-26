import React from "react";
import styles from "../App.module.css";

interface TrackerTableProps {
  tableContainerRef: React.RefObject<HTMLDivElement | null>;
  headerSlot: React.ReactNode;
  children: React.ReactNode;
}

/**
 * TrackerTable демонструє Slot Pattern (композицію компонентів).
 * Вона отримує headerSlot та children, усуваючи необхідність
 * прокидати пропси дочірнім компонентам.
 */
export const TrackerTable: React.FC<TrackerTableProps> = ({
  tableContainerRef,
  headerSlot,
  children,
}) => {
  return (
    <div className={styles.tableContainer} ref={tableContainerRef}>
      <table className={styles.table}>
        {headerSlot}
        {children}
      </table>
    </div>
  );
};
