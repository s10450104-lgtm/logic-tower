/*推石巨人 (The Stone Giant)
這一關是所有 RPG 遊戲最經典的機制 —— 「推箱子 (Sokoban)」。
不同於之前的「穿牆」或「撿鑰匙」，這次你要對地圖上的物件產生 物理推力。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>

using namespace std;

int main()
{
	char world[10]{};
	int hero = 0;
	int stone = 3;
	int goal = 9;
	int input;


	while (1)
	{
		system("cls");

		for (int i = 0; i < 10; i++)
		{
			if (hero == i) cout << 'H';
			else if (stone == i) cout << 'O';
			else if (goal == i) cout << 'G';
			else cout << '_';
		}

		if (stone == goal) 
		{
			cout << endl  << endl << "恭喜通關!!" << endl;
			break;
		}


		cout << endl << endl;
		cout << "a(左)d(右)";


		input = _getch();

		cout << endl << endl;

		if (input == 'q') break;
		else if(input == 'a') 
		{
			if (hero > 0) hero--;
			else
			{
				cout << "已達邊界，請回頭!" << endl;
				system("pause");
			}
			
		}
		else if (input == 'd')
		{
			if (hero < goal)
			{
				
				if (hero + 1 == stone)
				{
					stone++;
					hero++;
				}
				else if(hero < stone) hero++;
				else
				{
					cout << "已達邊界，請回頭!" << endl;
					system("pause");
				}
			}
			else
			{
				cout << "已達邊界，請回頭!" << endl;
				system("pause");
			}

		}
		else
		{
			cout << "哥們，不識字阿?" << endl;
			system("pause");
		}
	}
	return 0;
}
*/