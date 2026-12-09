/*【雙子星的羈絆】 (The Twin Arrays)
在兩組資料中，透過「索引 (Index)」將它們連結起來。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>

using namespace std;

int main()
{
	string name[3]{};
	string n;
	int power[3]{};
	int temp = 0;
	

	cout << "請輸入英雄大名:";
	for (int i = 0; i < 3; i++) cin >> name[i];
	
	cout << "請輸入英雄戰力值:";
	for (int i = 0; i < 3; i++) cin >> power[i];

	cout << endl;
	cout << name[0] << name[1] << name[2];
	cout << endl;
	cout << power[0] << setw(3) << power[1] << setw(3) << power[2]  << endl;
	
	for (int i = 0; i < 3; i++)
	{
		if (temp < power[i])
		{
			temp = power[i];
			n = name[i];
		}
	}

	cout << "MVP是:" << n << endl << "戰力值高達:" << temp << endl;


	return 0;
}
*/