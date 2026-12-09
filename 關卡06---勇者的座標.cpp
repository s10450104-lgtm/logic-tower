/*勇者的座標 (The Hero's Coordinate)
地圖是一個長度為 10 的陣列，全部填滿 _ (底線)。
只有一個格子顯示 H (Hero，勇者)。
玩家按 a / d 控制勇者左右移動。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>

using namespace std;

int main()
{
	char map[10]{};
	int x_hero = 0;
	char input;
	
	while(1)
	{
		system("cls");

		for (int i = 0; i < 10; i++)
		{
			if (i == x_hero) cout << "H";
			else cout << "_";
		}

		cout << endl << endl;

		cout << "請輸入 a (左) 或 d (右): ";

		input = _getch();
		cout << endl << endl;

		if (input == 'q') break;
		else if (input == 'a')
		{
			if (x_hero > 0) x_hero--;
			else
			{
				cout << "你已到達邊界,請回去吧!";
				system("pause");
			}
		}
		else if (input == 'd') 
		{
			if (x_hero  < 9) x_hero++;
			else
			{
				cout << "你已到達邊界,請回去吧!";
				system("pause");
			}
		}
		else
		{
			cout << "哥們,不識字阿?" << endl;
			system("pause");
		}
	}
	
	return 0;
}
*/