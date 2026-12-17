using System.Collections;
using System.Collections.Generic;
using Unity.VisualScripting;
using UnityEngine;
using UnityEngine.Timeline;

public class Plot : MonoBehaviour
{
    private List<GameObject> _flowers;
    [SerializeField]
    private GameObject _marker;

    private GameObject _planted;
    private int _flowerPointer = 0;

    private void Start()
    {
        LoadFlowers();
    }

    private void LoadFlowers()
    {
        List<GameObject> flowers = new List<GameObject> { };
        for (int i = 0; i < gameObject.transform.childCount; i++)
        {
            GameObject a = gameObject.transform.GetChild(i).gameObject;
            if (!a.CompareTag("Decor")) { continue; }
            flowers.Add(a);
        }
        _flowers = flowers;
    }

    public void Cycle()
    {
        if (_flowers.Count <= 0) { return; }
        _flowerPointer = (_flowerPointer + 1) % _flowers.Count;
        GameObject flower = _flowers[_flowerPointer];
        if (flower == null) { return;  }
        PlaceFlower(flower);
    }

    private void PlaceFlower(GameObject flowerObj)
    {
        if(_planted != null)
        {
            _planted.SetActive(false) ;
        }
        flowerObj.SetActive(true) ;
        _planted = flowerObj;
    }

    public void SetMarker(bool of)
    {
        _marker.SetActive(of);
    }
}
