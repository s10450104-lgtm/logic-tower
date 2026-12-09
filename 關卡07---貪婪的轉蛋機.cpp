/*【貪婪的轉蛋機】(The Gacha System)
模擬一次「10 連抽」，並根據機率判斷抽到了什麼階級的卡片。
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
	//SSR = 3%
	//SR  = 17%
	//R   = 80%
	int ssr_count = 0;
	int temp = 0;
	for (int i = 0; i < 10; i++)
	{
		temp  = rand() % 100;

		if (temp < 3)
		{
			cout << "出金!!!!" << endl;
			ssr_count++;
		}
		else if (temp > 2 && temp < 20) cout << "出紫!!" << endl;
		else cout << "出藍" << endl;
	}

	cout << "本次10連抽出金" << ssr_count << "次!!" << endl;
	if (ssr_count > 2) cout << "確認完畢,你是歐皇!!" << endl;
	else if (ssr_count == 0) cout << "確認完畢,你超衰!!" << endl;


	return 0;
}
*/