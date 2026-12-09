/*【冒險者的背包】(The Inventory)
把剛剛抽到的 10 個結果存進陣列，然後算出這一波你到底是賺是賠。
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
	int bp[10]{};
	int total_money = 0;

	for (int i = 0; i < 10; i++)
	{
		temp = rand() % 100;

		if (temp < 3)
		{
			cout << "出金!!!!" << endl;
			ssr_count++;
			bp[i] = 1000;
		}
		else if (temp > 2 && temp < 20)
		{
			cout << "出紫!!" << endl;
			bp[i] = 500;
		}
		else
		{
			cout << "出藍" << endl;
			bp[i] = 10;
		}
	}
	for (int i = 0; i < 10; i++) total_money += bp[i];


	cout << "本次10連抽出金" << ssr_count << "次!!" << endl;
	if (ssr_count > 2) cout << "確認完畢,你是歐皇!!" << endl;
	else if (ssr_count == 0) cout << "確認完畢,你超衰!!" << endl;
	
	if (total_money < 500) cout << "虧爛了" << endl;
	else if (total_money >= 3000) cout << "賺爛了賺爛了!!!" << endl;

	return 0;
}
*/