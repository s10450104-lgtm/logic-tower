/*凱薩的加密盤 (Caesar's Cipher)
你在鏡像迴廊撿到了一張敵軍的紙條，上面寫著奇怪的亂碼：ibmmp。
你抓到了一個敵軍小兵，他招供說：「我們只是把每個字母都 往後推了 1 格 而已...」
任務目標： 寫一個程式，讓使用者輸入一段文字（例如 hello），然後把它「加密」成每個字母都 +1（變成 ibmmp）。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>

using namespace std;

int main()
{
	char word[100]{};
	int temp = 0;

	cout << "請輸入一段文字:";
	cin >> word;
	cout << endl;

	
	while (word[temp] != '\0') temp++;

	for (int i = 0; i < temp; i++)
	{
		if (word[i] == 'z') word[i] = 'a';
		else word[i] += 1;
	}

	cout << "加密結果: " << word << endl;
	cout << "====================" << endl;

	for (int i = temp - 1;i >= 0; i--)
	{
		if (word[i] == 'a') word[i] = 'z';
		else word[i] -= 1;
	}
	
	cout << "解密還原: " << word << endl;

	return 0;
}
*/