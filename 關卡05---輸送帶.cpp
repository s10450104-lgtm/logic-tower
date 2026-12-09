/*輸送帶 (The Conveyor Belt)
這是一個工廠的輸送帶。
陣列裡有 5 個貨物 [1, 2, 3, 4, 5]。
每一次運作，所有的貨物都要 往右移一格。
最右邊掉下去的貨物，要由工人撿起來，放到 最左邊 (循環)。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>

using namespace std;

int main()
{
	int box[5] = { 1,2,3,4,5};
	char input;

	while (1)
	{
		// 畫面淨空
		system("cls");

		// 顯示畫面
		for (int i = 0; i < 5; i++) cout << box[i] << setw(3);

		cout << endl << endl;

		cout << "請輸入 a (左) 或 d (右): ";
		
		// 等待輸入
		input = _getch(); // 程式會暫停在這裡，直到你按鍵
		cout << endl << endl;

		// 判定

		if (input == 'q') break;
		else if (input == 'd')
		{
			int temp = box[4]; //存儲

			for (int i = 3; i >= 0; i--) box[i + 1] = box[i]; // 往後一格

			box[0] = temp; // 把剛剛存的丟到第一格
		}
		else if (input == 'a')
		{
			int temp = box[0]; //存儲

			for (int i = 0; i < 5; i++) box[i] = box[i + 1]; // 往前一格

			box[4] = temp; // 把剛剛存的丟到第五格
		}
		else
		{
			cout << "哥們,不識字嗎?"<< endl;
			system("pause");
		}

	}
	


	return 0;
}
*/