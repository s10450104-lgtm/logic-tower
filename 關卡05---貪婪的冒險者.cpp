/*貪婪的冒險者 (背包系統)
【目標：練習 陣列搜尋 (Search) 與 中斷迴圈 (break)】
你在迷宮裡撿到了一枚 傳說戒指 (代號 9)。 你的背包有 5 格，裡面已經裝了一些雜物。
請幫我寫一個程式，自動幫我找到背包裡「第一個空的格子 (0)」，把戒指放進去。
*/

/*
#include <iostream>
#include <string>

using namespace std;

int main()
{
	int bag[5] = { 1,5,0,1,0 }; // 1 = 藥水, 5 = 武器, 0 = 沒東西, 2 = 垃圾
	

	for (int i = 0; i < 5; i++)
	{
		if (bag[i] == 0)
		{
			bag[i] = 9;
			cout << "已將傳說戒指放入第" << i << "格" << endl;
			break;
		}
	}
	cout << "----------------------" << endl;
	for (int i = 0; i < 5; i++)
	{
		if (bag[i] == 1) cout << "藥水" << endl;
		if (bag[i] == 5) cout << "武器" << endl;
		if (bag[i] == 2) cout << "垃圾" << endl;
		if (bag[i] == 9) cout << "傳說戒指" << endl;
	}

	

	return 0;
}
*/