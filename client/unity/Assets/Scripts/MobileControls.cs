using UnityEngine;
using UnityEngine.EventSystems;

public class MobileControls : MonoBehaviour, IDragHandler, IPointerUpHandler, IPointerDownHandler
{
    public RectTransform joystickBackground;
    public RectTransform joystickHandle;
    public float handleRange = 50f;

    Vector2 input = Vector2.zero;

    public void OnDrag(PointerEventData eventData)
    {
        Vector2 pos = RectTransformUtility.PixelAdjustPoint(eventData.position, joystickBackground, null);
        Vector2 center = RectTransformUtility.PixelAdjustPoint(joystickBackground.position, joystickBackground, null);
        Vector2 delta = eventData.position - joystickBackground.position;
        float distance = Mathf.Min(delta.magnitude, handleRange);
        Vector2 direction = delta.normalized * distance;
        joystickHandle.anchoredPosition = direction;
        input = direction / handleRange;
    }

    public void OnPointerDown(PointerEventData eventData)
    {
        OnDrag(eventData);
    }

    public void OnPointerUp(PointerEventData eventData)
    {
        joystickHandle.anchoredPosition = Vector2.zero;
        input = Vector2.zero;
    }

    public Vector2 GetInput()
    {
        return input;
    }
}
