/*【地下城戰鬥系統】(Dungeon Combat System)
實作一個回合制的戰鬥循環。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>
#include <cstdlib> 
#include <ctime>   

using namespace std;

int main()
{
	srand(time(0));
	int p_hp = 100;
	int boss_hp = 300;
	int b_attack = 0;
	string bp[5] = { "藥水","聖劍" };
	int water = 3;
	int sword = 1;
	int choice = 0;

	while (1)
	{

		b_attack = rand() % 30 + 1;
		// -----------------玩家行動---------------------
		cout << "玩家血量:" << p_hp << endl;
		cout << "怪物血量:" << boss_hp << endl;
		cout << bp[0] << "還有" << water  << "瓶" << endl;
		cout << bp[1] << "還有" << sword << "把" << endl << endl;

		cout << "請輸入以下選項:" << endl;
		cout << "(1) 普通攻擊:固定造成20點傷害" << endl;
		cout << "(2) 聖劍裁決:" << endl << "條件:必須消耗一把聖劍" << endl;
		cout << "效果:造成200點傷害" << endl << endl;

		cout << "(3) 喝水補血:" << endl << "條件:必須消耗一罐水" << endl;
		cout << "效果:玩家恢復50hp" << endl;

		cin >> choice;

		if (choice == 1)
		{
			cout << "對boss造成20點傷害" << endl;
			boss_hp -= 20;
		}
		else if (choice == 2)
		{
			if (sword > 0)
			{
				cout << "聖劍裁決!!!" << endl;
				cout << "已對怪物造成200點高額傷害!!" << endl;
				cout << "聖劍已消耗一把" << endl;
				boss_hp -= 200;
				sword -= 1;
			}
			else
			{
				cout << "無多餘聖劍,請重新選擇!" << endl;
				continue;
			}
		}
		else if (choice == 3)
		{
			if (water > 0)
			{
				if (p_hp == 100)
				{
					cout << "血量已滿,無須補充" << endl;
					continue;
				}
				else if (p_hp + 50 > 100 && p_hp < 100)
				{
					p_hp = 100;
					water--;
				}
				else if (p_hp < 100) 
				{
					

					cout << "已補充玩家血量" << endl;
					p_hp += 50;
					water--;
				}
			}
			else
			{
				cout << "藥水已不夠!!請重新選擇" << endl;
				continue;
			}
		}
		else
		{
			cout << "請重新選擇!!" << endl;
			continue;
		}
		// -----------------玩家行動---------------------
		
		// -----------------怪物行動---------------------

		if (boss_hp > 0)
		{
			cout << "對玩家造成" << b_attack << "傷害" << endl;
			p_hp -= b_attack;
		}

		if (boss_hp <= 0)
		{
			cout << "怪物已死亡,玩家勝利!!" << endl;
			break;
		}
		else if(p_hp <= 0)
		{
			cout << "玩家已死亡,玩家失敗" << endl;
			break;
		}
		// -----------------怪物行動---------------------

	}



	return 0;
}
*/