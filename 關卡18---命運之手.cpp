#define _CRT_SECURE_NO_WARNINGS
#include <iostream>
#include <cstdio>

using namespace std;

/*
int getV(char c)
{
    if (c >= '2' && c <= '9') return(c - '0');
    if (c == 'T') return 10;
    if (c == 'J') return 11;
    if (c == 'Q') return 12;
    if (c == 'K') return 13;
    if (c == 'A') return 14;
    
    return 0;
}

void sort(char s[][3]) {
    for (int i = 0; i < 4; i++)
        for (int j = i + 1; j < 5; j++)
            if (getV(s[i][1]) < getV(s[j][1]))
            {
                for (int k = 0; k < 3; k++)
                { // 確保花色(0)跟點數(1)一起換過來
                    char temp = s[i][k];
                    s[i][k] = s[j][k];
                    s[j][k] = temp;
                }
            }
}



int getLevel(char s[5][3])
{
    sort(s);
    

    bool isStraight = true;
    bool isFlush = true;
   
    // 重複牌數鑑定器
    int count[15]{ 0 };
    for (int x = 0; x < 5; x++) count[getV(s[x][1])]++;

    int c4 = 0, c3 = 0, c2 = 0;
    for (int x = 2; x <= 14; x++)
    {
        if (count[x] == 4) c4++; 
        if (count[x] == 3) c3++;  
        if (count[x] == 2) c2++; 
    }
    // 重複牌數鑑定器

    for (int x = 1; x < 5; x++) if (getV(s[x - 1][1]) != getV(s[x][1]) + 1) isStraight = false; // 順子
    for (int x = 0; x < 5; x++) if (s[x][0] != s[0][0]) isFlush = false; // 同花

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

int compare(char s1[][3], char s2[][3]) {

    sort(s1); sort(s2);
    //cout << "Debug A[0]: " << s1[0][1] << " B[0]: " << s2[0][1] << endl;

    int levelA = getLevel(s1);
    int levelB = getLevel(s2);

    //cout << "Debug: " << levelA << " vs " << levelB << endl;

    if (levelA > levelB) return 1;
    if (levelA < levelB) return 2;
   
    if (levelA == levelB)
    {
        if (levelA == 1 || levelA == 5 || levelA == 6 || levelA == 9)
        {
            for (int x = 0; x < 5; x++)
            {
                int vA = getV(s1[x][1]);
                int vB = getV(s2[x][1]);
                if (vA > vB) return 1;
                if (vA < vB) return 2;
            }
        }
        if (levelA == 8)
        {
            if (getV(s1[2][1]) > getV(s2[2][1])) return 1;
            if (getV(s1[2][1]) < getV(s2[2][1])) return 2;
            if (getV(s1[2][1]) == getV(s2[2][1]))
            {
                int kickerA = (getV(s1[0][1]) == getV(s1[1][1])) ? getV(s1[4][1]) : getV(s1[0][1]);
                int kickerB = (getV(s2[0][1]) == getV(s2[1][1])) ? getV(s2[4][1]) : getV(s2[0][1]);

                if (kickerA > kickerB) return 1;
                if (kickerA < kickerB) return 2;
            }
        }
        if (levelA == 7)
        {
            if (getV(s1[2][1]) > getV(s2[2][1])) return 1;
            if (getV(s1[2][1]) < getV(s2[2][1])) return 2;
            if (getV(s1[2][1]) == getV(s2[2][1]))
            {
                int doubleA = (getV(s1[0][1]) == getV(s1[2][1])) ? getV(s1[3][1]) : getV(s1[0][1]);
                int doubleB = (getV(s2[0][1]) == getV(s2[2][1])) ? getV(s2[3][1]) : getV(s2[0][1]);

                if (doubleA > doubleB) return 1;
                if (doubleA < doubleB) return 2;
            }
        }
        if (levelA == 4)
        {
            if (getV(s1[2][1]) > getV(s2[2][1])) return 1;
            if (getV(s1[2][1]) < getV(s2[2][1])) return 2;
            if (getV(s1[2][1]) == getV(s2[2][1]))
            {
                int soloA[2]{ 0 }, soloB[2]{0};
                int nA = 0, nB = 0;
                
                for (int x = 0; x < 5; x++)
                {
                    if (getV(s1[x][1]) != getV(s1[2][1])) soloA[nA++] = getV(s1[x][1]);
                    if (getV(s2[x][1]) != getV(s2[2][1])) soloB[nB++] = getV(s2[x][1]);
                }
                if (soloA[0] > soloB[0]) return 1;
                if (soloA[0] < soloB[0]) return 2;
                if (soloA[1] > soloB[1]) return 1;
                if (soloA[1] < soloB[1]) return 2;
            }
        }
        if (levelA == 3)
        {
            int hA, lA, kA, hB, lB, kB;

            if (getV(s1[0][1]) == getV(s1[1][1]))
            {
                hA = getV(s1[0][1]);
                if (getV(s1[2][1]) == getV(s1[3][1]))
                {
                    lA = getV(s1[2][1]); kA = getV(s1[4][1]);
                }
                else
                {
                    lA = getV(s1[3][1]); kA = getV(s1[2][1]);
                }
            }
            else
            {
                hA = getV(s1[1][1]); lA = getV(s1[3][1]); kA = getV(s1[0][1]);
            }
            if (getV(s2[0][1]) == getV(s2[1][1]))
            {
                hB = getV(s2[0][1]);
                if (getV(s2[2][1]) == getV(s2[3][1]))
                {
                    lB = getV(s2[2][1]); kB = getV(s2[4][1]);
                }
                else
                {
                    lB = getV(s2[3][1]); kB = getV(s2[2][1]);
                }
            }
            else
            {
                hB = getV(s2[1][1]); lB = getV(s2[3][1]); kB = getV(s2[0][1]);
            }
            if (hA > hB) return 1;
            if (hA < hB) return 2;
            if (lA > lB) return 1;
            if (lA < lB) return 2;
            if (kA > kB) return 1;
            if (kA < kB) return 2;
        }
        if (levelA == 2)
        {
            int pairA = 0, pairB = 0;

            for (int x = 0; x < 4; x++)
            {
                if (getV(s1[x][1]) == getV(s1[x + 1][1]))
                {
                    pairA = getV(s1[x][1]);
                    break;
                }
            }
            for (int x = 0; x < 4; x++)
            {
                if (getV(s2[x][1]) == getV(s2[x + 1][1]))
                {
                    pairB = getV(s2[x][1]);
                    break;
                }
            }
            if (pairA > pairB) return 1;
            if (pairA < pairB) return 2;

            int soloA[3]{ 0 }, soloB[3]{ 0 };
            int nA = 0, nB = 0;
            
            for (int x = 0; x < 5; x++)
            {
                if (getV(s1[x][1]) != pairA) soloA[nA++] = getV(s1[x][1]);
                if (getV(s2[x][1]) != pairB) soloB[nB++] = getV(s2[x][1]);
            }
            for (int x = 0; x < 3; x++)
            {
                if (soloA[x] > soloB[x]) return 1;
                if (soloA[x] < soloB[x]) return 2;
            }
        }
    }
    return(0);
}

int main()
{
    char s[10][3], i = 0;
    while (scanf("%s", s[i]) == 1) {

        if (++i < 10) continue;

        int v = compare(s, s + 5);
        if (v == 0) cout << "Tie" << endl;
        else if (v == 1) cout << "A wins" << endl; // 只有回傳 1 才是 A 贏
        else if (v == 2) cout << "B wins" << endl; // 只有回傳 2 才是 B 贏

        i = 0;
    }

    return 0;
}
*/