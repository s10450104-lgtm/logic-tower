/*【黃金探測器】 (The Golden Search)
在一堆雜亂的石頭中，判斷 「有沒有」 黃金存在。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>

using namespace std;

int main()
{
	int num[5]{};
	int gold = 0;

	cout << "請輸入5個數字:(> 0, < 100)";

	for (int i = 0; i < 5; i++)
	{
		cin >> num[i];
		if (num[i] == 0 || num[i] > 100)
		{
			cout << "哥們,看不懂字嗎?" << endl;
			return 0;
		}
		if (num[i] == 100) gold++;
	}

	if (gold > 0) cout << "發現黃金" << endl;
	else cout << "全是石頭" << endl;


	return 0;
}
*/