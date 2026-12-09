/*上鎖的門 (The Locked Door)
勇者 H 眼前有一個寶藏 T，但是中間有一扇鎖住的門 | 擋住了去路。
地圖的另一邊有一把鑰匙 K。
勇者必須 先去撿鑰匙，門才會打開（消失），然後才能去拿寶藏。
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
	int x_key = 2;
	int x_door = 5;
	int x_treasure = 9;
	int input;
	int has_key = 0;

	while (1)
	{

		system("cls");

		for (int i = 0; i < 10; i++)
		{
			if (x_hero == i) cout << 'H';
			else if (x_key == i && has_key == 0) cout << 'K';
			else if (x_door == i && has_key == 0) cout << '|';
			else if (x_treasure == i) cout << 'T';
			else cout  << '-';

		}

		if (x_hero == x_treasure)
		{
			cout << endl << "恭喜獲得寶藏, 遊戲結束" ;
			break;
		}

		cout << endl << endl;

		cout << "a(左)d(右)移動";

		input = _getch();

		cout << endl << endl;

		if (input == 'q') break;
		else if (input == 'a')
		{
			if (x_hero > 0) x_hero--;
			else
			{
				cout << "你已到達邊界,請回頭!" << endl;
				system("pause");
			}
		}
		else if (input == 'd')
		{
			if (x_hero + 1 == x_door && has_key == 0)
			{
				cout << "你還沒有鑰匙!!";
				system("pause");
			}
			else if (x_hero < 9) x_hero++;
			else
			{
				cout << "你已到達邊界,請回頭!" << endl;
				system("pause");
			}
		}
		else
		{
			cout << "哥們,看不懂字嗎?" << endl;
				system("pause");
		}

		if (x_hero == x_key && has_key == 0)
		{
			has_key = 1;

			cout << "已獲得鑰匙,門已開啟!";

			system("pause");

			x_key = -1;
		}
	}
	return 0;
}
*/