/*你剛從一場激烈的戰鬥中歸來，背包裡塞滿了各種等級的「強化石」。
哥布林商人莫妮卡要求你將這些石頭分類好才能換取金幣。
強化石的等級分別是 1 級到 5 級。如果出現了等級 0 或大於 5 的石頭，那是無用的「廢料」。
*/

/*
#include <iostream>

using namespace std;

int main()
{
	int stone[6]{ 0,0,0,0,0,0 };
	int count[15]{};

	
	for (int i = 0; i < 15; i++)
	{
		cout << "請輸入強化石等級:";
		cin >> count[i];
	}

	for (int i = 0; i < 15; i++)
	{
		int lv = count[i];
		if (lv >= 1 && count[i] <= 5) stone[lv]++;
		else stone[0]++;
	}

	for (int i = 0; i < 5; i++) cout << "level" << i + 1 << ":" << stone[i + 1] << endl;

	cout << "waste:" << stone[0] << endl;


	return 0;
}
*/