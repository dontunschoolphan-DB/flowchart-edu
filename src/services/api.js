// src/services/api.js

// นำ URL ที่คัดลอกไว้จากตอน Deploy GAS มาใส่ตรงนี้
const GAS_URL = "https://script.google.com/macros/s/AKfycbypyKqyzR1Xerf3tGK05yF9QLgwftVYtGJEOiWPlCYz-ZAomTy0TzQS21gNVAy9rV45/exec"; 

export const fetchLeaderboard = async () => {
  try {
    const response = await fetch(`${GAS_URL}?action=getLeaderboard`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching leaderboard:", error);
    return [];
  }
};

export const saveScore = async (userData, gameName, score) => {
  try {
    const payload = {
      action: "saveScore",
      nickname: userData.nickname, // ดึงชื่อจาก object ผู้ใช้
      class: userData.class,       // ดึงห้องจาก object ผู้ใช้
      game_name: gameName,         // ชื่อด่าน
      score: score                 // คะแนน
    };
    
    const response = await fetch(GAS_URL, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return await response.json();
  } catch (error) {
    console.error("Error saving score:", error);
  }
};

export const loginAdmin = async (password) => {
  try {
    const response = await fetch(GAS_URL, {
      method: "POST",
      body: JSON.stringify({ action: "checkAdmin", password: password }),
    });
    const data = await response.json();
    return data.isValid;
  } catch (error) {
    console.error("Error checking admin:", error);
    return false;
  }
};

export const deleteScore = async (id) => {
  try {
    const response = await fetch(GAS_URL, {
      method: "POST",
      body: JSON.stringify({ action: "deleteScore", id: id }),
    });
    return await response.json();
  } catch (error) {
    console.error("Error deleting score:", error);
  }
};