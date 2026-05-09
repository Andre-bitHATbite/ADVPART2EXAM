import { useEffect, useState } from "react";
import {
    Alert,
    Button,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const GRID_SIZE = 8;

export default function Home() {
  const [bombCount, setBombCount] = useState(10);
  const [grid, setGrid] = useState([]);

  useEffect(() => {
    generateBoard();
  }, []);

  const generateBoard = () => {
    let newGrid = Array.from({ length: GRID_SIZE }, () =>
      Array.from({ length: GRID_SIZE }, () => ({
        isBomb: false,
        count: 0,
        revealed: false,
      }))
    );

  
    let placed = 0;
    while (placed < bombCount) {
      const r = Math.floor(Math.random() * GRID_SIZE);
      const c = Math.floor(Math.random() * GRID_SIZE);

      if (!newGrid[r][c].isBomb) {
        newGrid[r][c].isBomb = true;
        placed++;
      }
    }

    // 🔢 Compute numbers
    const dirs = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1],  [1, 0],  [1, 1],
    ];

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (newGrid[r][c].isBomb) continue;

        let count = 0;

        dirs.forEach(([dr, dc]) => {
          const nr = r + dr;
          const nc = c + dc;

          if (
            nr >= 0 &&
            nr < GRID_SIZE &&
            nc >= 0 &&
            nc < GRID_SIZE &&
            newGrid[nr][nc].isBomb
          ) {
            count++;
          }
        });

        newGrid[r][c].count = count;
      }
    }

    setGrid(newGrid);
  };



  const reveal = (r, c) => {
    const clickedCell = grid[r][c];

    
    if (clickedCell.isBomb) {
      const revealedGrid = grid.map(row =>
        row.map(cell => ({
          ...cell,
          revealed: true,
        }))
      );

      setGrid(revealedGrid);

      setTimeout(() => {
        Alert.alert("Boom 💣", "You hit a bomb!");
        generateBoard();
      }, 3000);

      return;
    }

   
    const updated = grid.map(row =>
      row.map(cell => ({ ...cell }))
    );

    updated[r][c].revealed = true;
    setGrid(updated);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💣 Minesweeper Lite</Text>

      {/* CONTROLS */}
      <View style={styles.controls}>
        <Button title="Reset Board" onPress={generateBoard} />

        <View style={styles.rowControls}>
          <Button
            title="-"
            onPress={() => setBombCount(Math.max(1, bombCount - 1))}
          />
          <Text style={{ marginHorizontal: 10 }}>
            Bombs: {bombCount}
          </Text>
          <Button
            title="+"
            onPress={() => setBombCount(bombCount + 1)}
          />
        </View>
      </View>

      {/* GRID */}
      <View style={styles.grid}>
        {grid.map((row, rIdx) => (
          <View key={rIdx} style={styles.row}>
            {row.map((cell, cIdx) => (
              <TouchableOpacity
                key={cIdx}
                style={[
                  styles.cell,
                  cell.revealed && cell.isBomb && styles.bombCell,
                ]}
                onPress={() => reveal(rIdx, cIdx)}
              >
                {cell.revealed ? (
                  cell.isBomb ? (
                    <Text style={styles.text}>💣</Text>
                  ) : (
                    <Text style={styles.text}>{cell.count}</Text>
                  )
                ) : (
                  <Text></Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  controls: {
    marginBottom: 15,
    alignItems: "center",
  },
  rowControls: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  grid: {
    marginTop: 10,
  },
  row: {
    flexDirection: "row",
  },
  cell: {
    width: 35,
    height: 35,
    borderWidth: 1,
    borderColor: "#999",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ddd",
  },
  bombCell: {
    backgroundColor: "#ff9999",
  },
  text: {
    fontWeight: "bold",
  },
});