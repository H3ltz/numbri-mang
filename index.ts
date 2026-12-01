
import { createInterface } from "node:readline";
import { readFile, writeFile } from "node:fs/promises";

const SCORE_FILE = `${process.env.HOME}/numbri-mang/score.json`;

interface Player {
  name: string;
  score: number;
}

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: true,
});

function ask(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer.trim());
    });
  });
}

async function getScores(): Promise<Player[]> {
  try {
    const data = await readFile(SCORE_FILE, "utf-8");
    const scores = JSON.parse(data);
    return Array.isArray(scores) ? scores : [];
  } catch {
    return [];
  }
}

async function saveScores(players: Player[]) {
  await writeFile(SCORE_FILE, JSON.stringify(players, null, 2));
}

async function showLeaderboard() {
  const players = await getScores();

  players.sort((a, b) => b.score - a.score);

  console.log("\n🏆 EDETABEL 🏆");
  console.log("========================");

  if (players.length === 0) {
    console.log("Edetabel on tühi.");
  }

  players.forEach((player, index) => {
    console.log(
      `${index + 1}. ${player.name} | ${player.score} punkti`
    );
  });

  console.log("========================");
}

async function playGame() {
  console.log("\n🎮 TERE TULEMAST NUMBRIARVAMISMÄNGU!");
  console.log("--------------------------------");

  const name = await ask("Sisesta oma nimi: ");

  if (!name) {
    console.log("Palun sisesta nimi!");
    return;
  }

  let maxNumber: number;

  while (true) {
    const answer = await ask("Vali maksimumarv (vähemalt 2): ");

    if (!/^\d+$/.test(answer)) {
      console.log("Palun sisesta täisarv!");
      continue;
    }

    maxNumber = Number(answer);

    if (!Number.isSafeInteger(maxNumber) || maxNumber < 2) {
      console.log("Maksimumarv peab olema vähemalt 2!");
      continue;
    }

    break;
  }

  const secretNumber = Math.floor(Math.random() * maxNumber) + 1;
  let mistakes = 0;

  console.log(`\nTere, ${name}!`);
  console.log(`Arva ära number vahemikus 1–${maxNumber}!`);

  while (true) {
    const answer = await ask("\nSisesta oma pakkumine: ");

    if (!/^\d+$/.test(answer)) {
      console.log("Palun sisesta täisarv!");
      continue;
    }

    const guess = Number(answer);

    if (guess < 1 || guess > maxNumber) {
      console.log(`Number peab olema 1–${maxNumber}!`);
      continue;
    }

    if (guess < secretNumber) {
      mistakes++;
      console.log("⬆️ Minu number on SUUREM!");
      console.log("Sinu punktid: " + Math.max(0, 10 - mistakes));
    } else if (guess > secretNumber) {
      mistakes++;
      console.log("⬇️ Minu number on VÄIKSEM!");
      console.log("Sinu punktid: " + Math.max(0, 10 - mistakes));
    } else {
      console.log("\n🎉 JEE, ARVASID ÄRA!");
      break;
    }
  }

  const score = Math.max(0, 10 - mistakes);

  console.log(`\nMängija: ${name}`);
  console.log(`Vale vastuseid: ${mistakes}`);
  console.log(`Lõpptulemus: ${score}`);

  const players = await getScores();

  players.push({ name, score });
  players.sort((a, b) => b.score - a.score);

  await saveScores(players);

  await showLeaderboard();
}

async function main() {
  console.log("\n================================");
  console.log("       NUMBRIARVAMISMÄNG");
  console.log("================================");

  while (true) {
    await playGame();

    const answer = (
      await ask("\nKas soovid uuesti mängida? (jah/ei): ")
    ).toLowerCase();

    if (answer !== "jah" && answer !== "j") {
      break;
    }
  }

  console.log("\n👋 Aitäh mängimast!");
  rl.close();
}

main().catch((error) => {
  console.error("Mängu viga:", error);
  rl.close();
});

