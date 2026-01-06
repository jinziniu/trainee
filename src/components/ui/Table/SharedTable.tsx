import * as React from "react";
import { Box, Text, Table as CTable } from "@chakra-ui/react";

type SharedTableProps = {
  title?: string;
  columns: string[];
  rows: React.ReactNode[][];
  width?: string | number;
  height?: string | number;
};

export default function Table({
  title,
  columns,
  rows,
  width = "full",
  height = "411px",
}: SharedTableProps) {
  return (
    <Box display="flex" flexDirection="column" gap="12px">
      {title ? (
        <Text fontSize="16px" fontWeight={600} color="#111827">
          {title}
        </Text>
      ) : null}

      <Box
        w={width}
        h={height}
        border="1px solid #F0F0F0"
        borderRadius="12px"
        overflow="hidden"
        bg="#FFFFFF"
      >
        <CTable.Root size="md" w="100%">
          <CTable.Header bg="#F8FAFC">
            <CTable.Row>
              {columns.map((c, i) => (
                <CTable.ColumnHeader
                  key={i}
                  fontSize="12px"
                  color="#64748B"
                  borderRight={
                    i === columns.length - 1 ? "none" : "1px solid #F0F0F0"
                  }
                  fontWeight={600}
                  borderBottom="1px solid background: #F7F8FB;
                  
"
                  borderColor="background: #F7F8FB;
"
                  py="12px"
                >
                  {c}
                </CTable.ColumnHeader>
              ))}
            </CTable.Row>
          </CTable.Header>

          <CTable.Body>
            {rows.map((row, rIdx) => (
              <CTable.Row key={rIdx} _hover={{ bg: "#FAFAFA" }}>
                {row.map((cell, cIdx) => (
                  <CTable.Cell
                    key={cIdx}
                    borderColor="#F0F0F0"
                    borderRight={
                      cIdx === row.length - 1 ? "none" : "1px solid #F0F0F0"
                    }
                  >
                    {cell}
                  </CTable.Cell>
                ))}
              </CTable.Row>
            ))}
          </CTable.Body>
        </CTable.Root>
      </Box>
    </Box>
  );
}
