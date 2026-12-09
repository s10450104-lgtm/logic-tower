#include <iostream>
#include <cstdio>
#include <cstdlib>

using namespace std;

/*
int getV(string s)
{
    char c = s[1];
    if (c >= '2' && c <= '9') return(c - '0');
    if (c == 'T') return 10;
    if (c == 'J') return 11;
    if (c == 'Q') return 12;
    if (c == 'K') return 13;
    if (c == 'A') return 14;

    return 0;
}

void sort(string s[5]) {
    for (int i = 0; i < 4; i++)
        for (int j = i + 1; j < 5; j++)
            if (getV(s[i]) < getV(s[j]))
                swap(s[i], s[j]); 
}

int getLevel(string s[5])
{
    string temp[5];
    for (int i = 0; i < 5; i++) temp[i] = s[i];

    sort(temp);

    bool isStraight = true;
    bool isFlush = true;

    // 重複牌數鑑定器
    int count[15]{ 0 };
    for (int x = 0; x < 5; x++) count[getV(temp[x])]++;

    int c4 = 0, c3 = 0, c2 = 0;
    for (int x = 2; x <= 14; x++)
    {
        if (count[x] == 4) c4++;
        if (count[x] == 3) c3++;
        if (count[x] == 2) c2++;
    }
    // 重複牌數鑑定器

    for (int x = 1; x < 5; x++) // 順子
    {
        if (getV(temp[x - 1]) != getV(temp[x]) + 1) isStraight = false; 
        if (getV(temp[0]) == 14 && getV(temp[1]) == 5 && getV(temp[2]) == 4 && getV(temp[3]) == 3 && getV(temp[4]) == 2)
            isStraight = true;
    }
    for (int x = 0; x < 5; x++) if (temp[x][0] != temp[0][0]) isFlush = false; // 同花

    if (isStraight && isFlush) return 9; // 同花順
    if (c4 == 1)               return 8; // 鐵支
    if (c3 == 1 && c2 == 1)    return 7; // 葫蘆
    if (isFlush)               return 6; // 同花
    if (isStraight)            return 5; // 順子
    if (c3 == 1)               return 4; // 三條
    if (c2 == 2)               return 3; // 兩對
    if (c2 == 1)               return 2; // 一對
                               return 1; // 烏龍
}


string deck[52];
int base = 52;

void shuffleOnce()
{
    int r = rand();
    int x = r % base;

    swap(deck[x], deck[base - 1]);

    base--; if (base == 1) base = 52;
}

void moveToBottom()
{
    string top[5];
    
    for (int x = 0; x < 5; x++) top[x] = deck[x];

    for (int x = 0; x < 47; x++) deck[x] = deck[x + 5];

    for (int x = 0; x < 5; x++) deck[47 + x] = top[x];
}

int main()
{
    int seed, n;

    if (!(cin >> seed)) return 0;
    srand(seed);
    for (int x = 0; x < 52; x++) cin >> deck[x];

    cin >> n;

    for (int x = 0; x < n; x++)
    {
        int pressCount = 0;

        while (true)
        {
            pressCount++;
            shuffleOnce();

            string hand[5];
            
            for (int i = 0; i < 5; i++) hand[i] = deck[i];

            if (getLevel(hand) >= 5)
            {
                cout << pressCount << ":";
                for (int i = 0; i < 5; i++) cout << " " << deck[i];
                cout << endl;

                moveToBottom();
                break;
            }
        }
    }
    return 0;
}
*/