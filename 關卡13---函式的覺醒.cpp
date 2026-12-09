/*【函式的覺醒】(The Awakening of Functions)
把冗長的 main 函式拆解成小零件。
*/

/*
#include <iostream>
#include <string>
#include <ctime>
#include <cstdlib>

using namespace std;

// ==========================================
// ⚔️ 軍械庫 (函式定義區) - 寫在 main 上面
// ==========================================

// 1. 【工兵小隊】只負責畫線，不回傳任何東西 (void)
void printLine()
{
    cout << "---------------------------------------" << endl;
}

// 2. 【情報官】負責顯示戰況，需要接收 4 個數據
//    (玩家血量, 魔王血量, 水瓶數, 聖劍數)
void showStatus(int p_hp, int boss_hp, int water, int sword)
{
    // [任務 1] 呼叫 printLine(); 畫出上分隔線
    printLine();

    // [任務 2] 把你原本顯示血量的 cout 搬進來
    // 提示：使用這裡的變數名稱 p_hp, boss_hp...
    cout << "玩家 HP: " << p_hp << " | 魔王 HP: " << boss_hp << endl;
    cout << "背包: 藥水 x" << water << " | 聖劍 x" << sword << endl;

    // [任務 3] 再呼叫一次 printLine(); 畫出下分隔線
    printLine();
}

// 3. 【狂戰士】負責揮刀，計算並「回傳」傷害值 (return int)
int playerAttack()
{
    // [任務 4] 這裡可以寫死 20，或者寫個隨機數
    int damage = 20;
    // int damage = rand() % 10 + 15; // 想要隨機也可以打開這行

    return damage; // ★ 關鍵！把傷害值丟回給 main
}

// ==========================================
// 👑 指揮官 (主程式)
// ==========================================
int main()
{
    srand(time(0));

    // 變數初始化
    int myHP = 100;
    int bossHP = 100;
    int water = 3;
    int sword = 1;
    int choice = 0;

    cout << "=== 函式覺醒戰鬥開始！ ===" << endl;

    while (true)
    {
        // ★ 呼叫情報官 (把 main 的變數傳給分身)
        showStatus(myHP, bossHP, water, sword);

        // 顯示選單
        cout << "請選擇: (1)普通攻擊 (2)聖劍裁決 (3)喝水" << endl;
        cin >> choice;

        if (choice == 1)
        {
            // ★ 呼叫狂戰士，並把回傳的傷害存起來
            int dmg = playerAttack();

            cout << "你揮劍攻擊，造成了 " << dmg << " 點傷害！" << endl;
            bossHP -= dmg; // 這裡才真的扣血
        }
        else if (choice == 2)
        {
            // (這裡先照舊寫，我們之後再來把這裡也變成函式)
            if (sword > 0) {
                cout << "聖劍裁決！" << endl;
                bossHP -= 50;
                sword--;
            }
            else {
                cout << "沒劍了！" << endl;
            }
        }
        else if (choice == 3)
        {
            // (這裡也先照舊)
            if (water > 0) {
                cout << "咕嚕咕嚕..." << endl;
                myHP += 50;
                if (myHP > 100) myHP = 100;
                water--;
            }
            else {
                cout << "沒水了！" << endl;
            }
        }

        // 檢查勝負
        if (bossHP <= 0) {
            cout << "魔王被討伐了！勝利！" << endl;
            break;
        }
    }

    return 0;
}
*/