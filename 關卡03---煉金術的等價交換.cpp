/*【煉金術的等價交換】 (Equivalent Exchange)
在不破壞物質的情況下，交換兩個容器裡的內容物。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>

using namespace std;

int main()
{
	int bp[5] = { 10,20,30,40,50 };
	int temp;
	int num[2]{};

	for (int i = 0; i < 5; i++) cout << setw(3) << bp[i];

	cout << endl;

	cout << "請輸入想交換的位置:(0 ~ 4)";

	for (int i = 0; i < 2; i++)
	{
		cin >> num[i];
	}

	temp = bp[num[0]];
	bp[num[0]] = bp[num[1]];
	bp[num[1]] = temp;

	cout << endl;

	for(int i = 0; i < 5; i++) cout << setw(3) << bp[i];


	return 0;
}
*/